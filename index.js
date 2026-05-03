const express = require('express');
const app = express();
app.use(express.json());

app.post('/webhook/vapi', async (req, res) => {
  const { message } = req.body;

  if (message.type === 'tool-calls') {
    const results = [];
    for (const toolCall of message.toolCallList) {
      const { name, parameters } = toolCall.function;
      let result = {};

      if (name === 'bookAppointment') {
        result = {
          success: true,
          message: `Appointment book ho gayi ${parameters.patient_name} ke liye ${parameters.appointment_date} ko ${parameters.doctor_name} ke saath`
        };
      } else if (name === 'getPatientStatus') {
        result = {
          status: 'Stable',
          ward: 'Ward 3',
          bed: 'B-14',
          message: 'Mareez theek hain'
        };
      } else if (name === 'getDoctorSchedule') {
        result = {
          available: true,
          timing: 'Subah 9 baje se dopahar 2 baje tak',
          days: 'Monday se Saturday'
        };
      } else if (name === 'logCallMessage') {
        result = { logged: true, message: 'Message note kar liya gaya hai' };
      }

      results.push({ toolCallId: toolCall.id, result: JSON.stringify(result) });
    }
    return res.json({ results });
  }

  if (message.type === 'end-of-call-report') {
    console.log('Call khatam hui:', message.summary);
    return res.sendStatus(200);
  }

  res.sendStatus(200);
});

app.get('/', (req, res) => res.send('Sara Hospital Bot chal raha hai!'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server port ${PORT} pe chal raha hai`));
