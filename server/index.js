import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory mock store (persists via PostgreSQL in production)
const leadsDb = [];
const contactDb = [];
const newsletterDb = [];

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', service: 'ThinkinIT API Engine', timestamp: new Date() });
});

// Demo Request Endpoint
app.post('/api/demo-request', (req, res) => {
  const { companyName, industry, fullName, email, phone, requirements, preferredTime } = req.body;
  if (!companyName || !fullName || !email) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const newLead = {
    id: `DEMO-${Date.now()}`,
    companyName,
    industry,
    fullName,
    email,
    phone: phone || 'N/A',
    requirements: requirements || 'General Platform Demo',
    preferredTime: preferredTime || '10:00 AM EST',
    createdAt: new Date().toISOString(),
    status: 'Pending Review'
  };

  leadsDb.push(newLead);
  console.log('[API] New Demo Request received:', newLead);

  res.status(201).json({
    message: 'Demo request recorded successfully',
    leadId: newLead.id,
    lead: newLead
  });
});

// Contact Form Endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const msgPayload = {
    id: `MSG-${Date.now()}`,
    name,
    email,
    subject: subject || 'General Inquiry',
    message,
    createdAt: new Date().toISOString()
  };

  contactDb.push(msgPayload);
  res.status(201).json({ message: 'Message submitted successfully', id: msgPayload.id });
});

// Newsletter Subscription Endpoint
app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Invalid email address' });
  }

  newsletterDb.push({ email, subscribedAt: new Date().toISOString() });
  res.json({ message: 'Subscribed to ThinkinIT Newsletter' });
});

// Get Leads for Admin Dashboard Preview
app.get('/api/leads', (req, res) => {
  res.json({ leads: leadsDb, total: leadsDb.length });
});

app.listen(PORT, () => {
  console.log(`ThinkinIT Express REST API Server running on port ${PORT}`);
});
