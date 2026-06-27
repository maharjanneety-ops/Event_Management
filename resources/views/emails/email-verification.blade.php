<!DOCTYPE html>
<html>
<head>
    <title>Verify Your Email</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .button { display: inline-block; padding: 12px 24px; background: #4f46e5; color: #fff; text-decoration: none; border-radius: 6px; }
    </style>
</head>
<body>
    <div class="container">
        <h2>Welcome to Event Management System!</h2>
        <p>Hi {{ $user->name }},</p>
        <p>Please click the button below to verify your email address.</p>
        <p>
            <a href="{{ url('/verify-email?token=' . $token) }}" class="button">Verify Email</a>
        </p>
        <p>This link expires in 24 hours.</p>
        <p>If you did not create an account, no further action is required.</p>
    </div>
</body>
</html>
