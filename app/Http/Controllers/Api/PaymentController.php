<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\Payment;
use App\Models\Registration;
use App\Services\StripeService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function __construct(private StripeService $stripe) {}

    public function checkout(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'event_id' => 'required|exists:events,id',
        ]);

        $user = $request->user();
        $event = Event::findOrFail($validated['event_id']);

        if ($event->price <= 0) {
            return response()->json(['message' => 'This event is free. No payment needed.'], 400);
        }

        $existingReg = Registration::where('user_id', $user->id)
            ->where('event_id', $event->id)
            ->first();

        if ($existingReg) {
            return response()->json(['message' => 'Already registered for this event.'], 400);
        }

        if ($event->max_attendees > 0 && $event->registered_count >= $event->max_attendees) {
            return response()->json(['message' => 'Event is at full capacity.'], 400);
        }

        $registration = Registration::create([
            'user_id' => $user->id,
            'event_id' => $event->id,
            'status' => 'confirmed',
            'registered_at' => now(),
            'ticket_qr' => strtoupper(substr(md5(uniqid()), 0, 8)),
        ]);

        $event->increment('registered_count');

        try {
            $session = $this->stripe->createCheckoutSession([
                'amount' => $event->price,
                'currency' => 'usd',
                'product_name' => $event->title,
                'product_description' => "Ticket for {$event->title}",
                'success_url' => url("/payment/success?session_id={CHECKOUT_SESSION_ID}&registration_id={$registration->id}"),
                'cancel_url' => url("/payment/cancel?registration_id={$registration->id}"),
                'email' => $user->email,
                'metadata' => [
                    'user_id' => (string) $user->id,
                    'registration_id' => (string) $registration->id,
                    'event_id' => (string) $event->id,
                ],
            ]);

            Payment::create([
                'user_id' => $user->id,
                'registration_id' => $registration->id,
                'event_id' => $event->id,
                'amount' => $event->price,
                'currency' => 'usd',
                'stripe_session_id' => $session->id,
                'status' => 'pending',
            ]);

            return response()->json([
                'data' => [
                    'checkout_url' => $session->url,
                    'session_id' => $session->id,
                    'registration_id' => $registration->id,
                ],
            ]);
        } catch (\Exception $e) {
            $registration->update(['status' => 'cancelled']);
            $event->decrement('registered_count');

            return response()->json(['message' => 'Payment processing failed: ' . $e->getMessage()], 500);
        }
    }

    public function success(Request $request): JsonResponse
    {
        $sessionId = $request->get('session_id');
        $registrationId = $request->get('registration_id');

        try {
            $session = $this->stripe->retrieveSession($sessionId);

            $payment = Payment::where('stripe_session_id', $sessionId)->first();
            if ($payment) {
                $payment->update([
                    'stripe_payment_intent_id' => $session->payment_intent,
                    'status' => 'completed',
                    'paid_at' => now(),
                ]);
            }

            return response()->json([
                'message' => 'Payment successful! You are registered for the event.',
                'data' => ['registration_id' => $registrationId],
            ]);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Could not verify payment.'], 500);
        }
    }

    public function cancel(Request $request): JsonResponse
    {
        $registrationId = $request->get('registration_id');
        if ($registrationId) {
            $registration = Registration::find($registrationId);
            if ($registration && $registration->status === 'confirmed') {
                $registration->update(['status' => 'cancelled']);
                $registration->event()->decrement('registered_count');
            }
        }

        return response()->json(['message' => 'Payment cancelled.']);
    }

    public function history(Request $request): JsonResponse
    {
        $payments = Payment::where('user_id', $request->user()->id)
            ->with('event')
            ->latest()
            ->get();

        return response()->json(['data' => $payments]);
    }

    public function webhook(Request $request): JsonResponse
    {
        $payload = $request->getContent();
        $sigHeader = $request->header('Stripe-Signature');
        $endpointSecret = config('stripe.webhook_secret');

        try {
            $event = \Stripe\Webhook::constructEvent($payload, $sigHeader, $endpointSecret);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Invalid signature.'], 400);
        }

        if ($event->type === 'checkout.session.completed') {
            $session = $event->data->object;
            $payment = Payment::where('stripe_session_id', $session->id)->first();

            if ($payment && $payment->status === 'pending') {
                $payment->update([
                    'stripe_payment_intent_id' => $session->payment_intent,
                    'status' => 'completed',
                    'paid_at' => now(),
                ]);
            }
        }

        return response()->json(['message' => 'Webhook received.']);
    }
}
