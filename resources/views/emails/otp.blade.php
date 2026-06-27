<!DOCTYPE html>
<html>
<head>
    <title>Your OTP Code</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .otp { font-size: 32px; letter-spacing: 8px; font-weight: bold; text-align: center; padding: 20px; background: #f3f4f6; border-radius: 8px; margin: 20px 0; }
    </style>
</head>
<body>
    <div class="container">
        <h2>Your Login OTP</h2>
        <p>Hi {{ $user->name }},</p>
        <p>Use the following OTP to log in to your account:</p>
        <div class="otp">{{ $otp }}</div>
        <p>This code expires in 5 minutes.</p>
        <p>If you did not request this, please ignore this email.</p>
    </div>
</body>
</html>
