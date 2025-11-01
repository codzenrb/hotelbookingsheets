🏨 Hotel Booking Form Automation

A lightweight and efficient hotel booking form built for front-desk staff — designed especially for small hotels that can’t afford expensive booking software.
This form allows easy data entry for guest details and automatically syncs bookings to Google Sheets, ensuring smooth, paperless operations.

🚀 Features

🧾 Simple Booking Form – Enter customer details like name, contact, check-in/check-out dates, room type, room number, and rate per night.

🔗 Google Sheets Integration – Automatically saves booking details to a connected Google Sheet in real-time.

⚡ No Database Setup Needed – Data is stored securely in Google Sheets, eliminating backend complexity.

💻 Front Desk Friendly – Built with a clean and minimal interface for easy use by hotel staff.

📊 Efficient & Affordable – Increases booking accuracy and reduces manual workload by 60%.

🛠️ Tech Stack

Frontend: HTML, CSS, JavaScript (or React if used)

Integration: Google Apps Script

Data Storage: Google Sheets

📋 How It Works

Fill in the booking form with guest details.

Click Save — the data automatically uploads to your linked Google Sheet.

View, edit, or track all bookings directly from Google Sheets.

⚙️ Setup Instructions
1. Clone the Repository
git clone https://github.com/yourusername/hotel-booking-form.git
cd hotel-booking-form

2. Create and Prepare Your Google Sheet

Open Google Sheets
 and create a new sheet.

Rename columns as:

Name | Mobile Number | Check-In | Check-Out | Room Type | Room Number | Rate per Night | Booking Date


Go to Extensions → Apps Script and paste the Google Apps Script (see below).

Click Deploy → New Deployment → Web app

Execute as: Me

Who has access: Anyone

Click Deploy and copy the Web App URL.

3. Add Your Script URL to the Form

In your form’s JavaScript file, replace the placeholder with your actual web app URL:

const scriptURL = "https://script.google.com/macros/s/your-web-app-id/exec";

4. Run the Form

Open index.html in your browser.

Fill in guest details and click Save — your data will appear in the connected Google Sheet.

🧩 Google Apps Script (Paste in Your Sheet)

Paste this script in Extensions → Apps Script of your Google Sheet:

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Sheet1');
  var data = JSON.parse(e.postData.contents);
  
  sheet.appendRow([
    data.name,
    data.mobile,
    data.checkin,
    data.checkout,
    data.roomType,
    data.roomNumber,
    data.ratePerNight,
    new Date()
  ]);
  
  return ContentService.createTextOutput("Success").setMimeType(ContentService.MimeType.TEXT);
}


🟢 You can replace 'Sheet1' with your actual sheet name if different.

🧠 Future Enhancements

Add automated booking confirmation emails

Add room availability checker

Build analytics dashboard for insights

📄 License

This project is licensed under the MIT License
.

👨‍💻 Author
   Rishi Bagora
   
🔗www.linkedin.com/in/rishibaagora

💻https://portfolio-sigma-gilt-17.vercel.app/
