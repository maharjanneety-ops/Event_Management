<!DOCTYPE html>
<html>
<head>
    <title>Welcome!</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    </style>
</head>
<body>
    <div class="container">
        <h2>Welcome to Event Management System!</h2>
        <p>Hi {{ $user->name }},</p>
        <p>Your account has been created successfully. We're excited to have you on board!</p>
        <p>Browse events, register for those you love, and connect with organizers.</p>
    </div>
</body>
</html>
