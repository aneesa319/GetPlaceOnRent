// src/components/PrivacyPolicy.tsx (REPLACEMENT)
export default function PrivacyPolicy() {
  return (
    <div className="container">
      <div className="privacy-box">
        <h2>Privacy Policy</h2>

        <div className="policy-scroll">
          <p><strong>Effective Date: September 25, 2025</strong></p>
          <p>Your privacy is important to Rentwee. This Privacy Policy explains how we collect, use, and disclose your information when you use our platform.</p>

          <h3>1. Information We Collect</h3>
          <p>We collect information you provide directly to us, such as your name, email address, and profile details when you register. We also collect content you post, including property listings, messages, and feedback.</p>

          <h3>2. How We Use Information</h3>
          <p>We use the information to:</p>
          <ul>
            <li>Provide, maintain, and improve our platform and services.</li>
            <li>Facilitate communication and transactions between users.</li>
            <li>Monitor and analyze trends, usage, and activities.</li>
            <li>Detect, investigate, and prevent fraudulent transactions and other illegal activities.</li>
          </ul>

          <h3>3. Information Sharing</h3>
          <p>We do not share your personal information with third parties except as necessary to provide our services, comply with the law, or protect our rights.</p>
          <ul>
            <li>**Other Users**: Your profile information and listing details are visible to other users to facilitate renting and communication.</li>
            <li>**Service Providers**: We may share information with vendors who need access to information to perform services on our behalf (e.g., cloud hosting).</li>
          </ul>
          
          <h3>4. Data Security</h3>
          <p>We implement reasonable security measures designed to protect your information. However, no security system is impenetrable, and we cannot guarantee the security of our systems 100%.</p>
          
          <h3>5. Your Choices</h3>
          <p>You may update, correct, or delete your profile information at any time. If you wish to deactivate your account, please contact us directly.</p>

          <h3>6. Changes to this Policy</h3>
          <p>We may change this Privacy Policy from time to time. If we make changes, we will notify you by revising the "Effective Date" at the top of this policy.</p>

        </div>
        <div className="controls">
          {/* Note: The buttons are now for aesthetic/mockup purposes only */}
          <button className="muted">Reject</button> 
          <button>Accept & Close</button>
        </div>
      </div>
    </div>
  );
}