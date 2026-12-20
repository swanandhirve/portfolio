const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const frontendDirectory = path.join(__dirname, '..', 'frontend');
const imagesDirectory = path.join(frontendDirectory, 'images');
const publicImages = new Set([
  'project-electron.svg',
  'project-ai-assistant.svg',
  'Swanand.pdf',
]);

const pageRoutes = {
  '/': 'index.html',
  '/about': 'about.html',
  '/experience': 'experience.html',
  '/projects': 'projects.html',
  '/skills': 'skills.html',
  '/freelancing': 'freelancing.html',
};

Object.entries(pageRoutes).forEach(([route, page]) => {
  app.get(route, (req, res, next) => {
    res.sendFile(path.join(frontendDirectory, page), (error) => {
      if (error) {
        next(error);
      }
    });
  });
});

app.use('/images', (req, res, next) => {
  const filename = req.path.slice(1);
  if (filename.includes('/') || !publicImages.has(filename)) {
    return res.sendStatus(404);
  }

  res.sendFile(path.join(imagesDirectory, filename), (error) => {
    if (error) {
      next(error);
    }
  });
});

app.use(express.static(frontendDirectory, { dotfiles: 'deny' }));

app.post('/send-email', async (req, res) => {
  const { name, email, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: 'Gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    let messageHTML = `
    You have recieved a new message from your website contact form.<br/>
    <b>Name:</b> ${name} <br/>
    <b>Email:</b> ${email} <br/>
    <b>Message:</b> ${message} <br/>
    `;

    await transporter.sendMail({
      from: email,
      to: process.env.EMAIL_USER,
      subject: `New message from ${name}`,
      html: messageHTML,
    });

    res.status(200).send('Email sent successfully');
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).send('Failed to send email');
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
