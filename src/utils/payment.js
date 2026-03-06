import { usePaystackConsumer } from 'react-paystack';

// You'll get this key from your Paystack Dashboard (settings)
const PAYSTACK_PUBLIC_KEY = 'pk_test_your_key_here'; 

export default function MassIntentionForm() {
  const [formData, setFormData] = useState({ /* ... same as before ... */ });
  const amount = 1000 * 100; // Paystack works in Kobo (1000 Naira = 100,000 Kobo)

  const config = {
    reference: (new Date()).getTime().toString(),
    email: user?.email || "guest@example.com",
    amount: amount,
    publicKey: PAYSTACK_PUBLIC_KEY,
    metadata: { ...formData } // Send intention details to Paystack
  };

  const initializePayment = usePaystackConsumer(config);

  const onSuccess = (reference) => {
    // This runs after the parishioner pays successfully
    console.log("Payment Successful!", reference);
    // Call your Node.js API here to save the intention to the database
  };

  const handlePay = (e) => {
    e.preventDefault();
    initializePayment(onSuccess);
  };

  // ... rest of your form component
}