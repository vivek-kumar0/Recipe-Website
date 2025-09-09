<?php
// Enable error reporting (for development only)
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Get raw JSON input
$data = json_decode(file_get_contents("php://input"));

// If no data, stop
if (!$data) {
  echo "No input data received.";
  exit;
}

// MySQL connection
$conn = new mysqli("localhost", "root", "", "contact");

// Check DB connection
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

// Sanitize inputs
$name = $conn->real_escape_string($data->name ?? '');
$email = $conn->real_escape_string($data->email ?? '');
$subject = $conn->real_escape_string($data->subject ?? '');
$message = $conn->real_escape_string($data->message ?? '');
$timestamp = date("Y-m-d H:i:s");

// Insert into database
$sql = "INSERT INTO contact (name, email, subject, message, timestamp)
        VALUES ('$name', '$email', '$subject', '$message', '$timestamp')";

if ($conn->query($sql) === TRUE) {
  // Email sending section
  $to = "vivekkumarrdemos@gmail.com";  // ✅ Your destination email
  $email_subject = "New Contact Form Submission: $subject";
  $email_body = "You received a new message on your website:\n\n" .
                "Name: $name\n" .
                "Email: $email\n" .
                "Subject: $subject\n" .
                "Message:\n$message\n\n" .
                "Submitted on: $timestamp";

  $headers = "From: noreply@yourdomain.com\r\n";
  $headers .= "Reply-To: $email\r\n";
  $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

  if (mail($to, $email_subject, $email_body, $headers)) {
    echo "Message sent successfully and emailed!";
  } else {
    echo "Message saved, but email failed to send.";
  }
} else {
  echo "Error saving to database: " . $conn->error;
}

$conn->close();
?>
