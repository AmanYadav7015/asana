import React, { useState } from 'react';

export default function AsanaPricingPage() {
  const [compareOpen, setCompareOpen] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleCompare = () => {
    setCompareOpen(!compareOpen);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "How does Asana's pricing work?",
      answer: "Asana offers flexible pricing based on your team size and needs. The Personal plan is free for up to 10 users. Starter costs $10.99 per user/month (billed annually) or $13.49 (billed monthly). Advanced is $24.99 per user/month (annually) or $30.49 (monthly). Enterprise and Enterprise+ require custom pricing - contact sales for details. All paid plans unlock additional features like timeline views, advanced reporting, and automation capabilities."
    },
    {
      question: "How is AI Studio priced?",
      answer: "AI Studio is available on Starter, Advanced, Enterprise, and Enterprise+ plans. It comes with base AI features included, and additional AI credits can be purchased separately as needed for more advanced automation and AI-powered workflows. The exact pricing for additional credits varies - contact sales for custom pricing based on your usage requirements."
    },
    {
      question: "We need to change the number of people in our team. How will that work?",
      answer: "Changing your team size is flexible with Asana. You can add users at any time, and you'll be charged a prorated amount for the remainder of your billing period. If you remove users, the change takes effect at your next renewal. For annual plans, you can scale up immediately, and for downgrades, changes apply at renewal to ensure uninterrupted service. Contact your account admin or Asana support for assistance with adjusting your team size."
    },
    {
      question: "How secure is Asana?",
      answer: "Asana takes security very seriously. All plans include 256-bit encryption at rest and in transit, SOC 2 Type II compliance, multi-factor authentication, and regular security audits. Enterprise plans add SAML single sign-on, advanced admin controls, and dedicated support. Enterprise+ includes HIPAA compliance options, data residency controls, audit logs, and integration with security information and event management (SIEM) systems. Asana maintains industry-leading security certifications and undergoes regular third-party security assessments."
    },
    {
      question: "Do you offer academic pricing?",
      answer: "Yes! Asana offers special pricing for qualified educational institutions and academic organizations. Students and educators can access Asana's Premium features at discounted rates. To qualify, you'll need to verify your academic status through your institution email address. Contact Asana's education team or visit the education section on the website to learn more about eligibility requirements and apply for academic pricing."
    },
    {
      question: "Should I upgrade my organization or my team?",
      answer: "The choice depends on your collaboration needs. Upgrading your entire organization ensures everyone has access to the same features and can collaborate seamlessly across all teams and projects. This is ideal for company-wide initiatives and cross-functional work. Upgrading just your team is more budget-friendly and works well if your team operates independently. However, collaboration with non-upgraded teams will be limited to basic features. Consider your workflow dependencies and budget when deciding."
    },
    {
      question: "Will I be charged sales tax?",
      answer: "Sales tax or VAT may apply depending on your location and local tax regulations. Asana automatically calculates and applies applicable taxes based on your billing address. Tax rates vary by country, state, and region. You'll see the final amount including any applicable taxes before completing your purchase. For specific questions about taxation in your region or to provide tax exemption certificates, contact Asana's billing support team."
    },
    {
      question: "Is there an on-premises version of Asana?",
      answer: "Asana is a cloud-based platform and does not offer an on-premises installation. However, Asana provides enterprise-grade security, compliance certifications, and data residency options that meet most organization's requirements. For Enterprise+ customers, data residency features allow you to specify where your data is stored geographically. The cloud-based model ensures you always have access to the latest features, automatic backups, and 99.9% uptime without managing infrastructure."
    },
    {
      question: "How does Asana protect my data?",
      answer: "Asana employs multiple layers of protection for your data. This includes 256-bit AES encryption for data at rest and TLS 1.2+ for data in transit, regular automated backups, strict access controls, and comprehensive audit logging. Asana's infrastructure is hosted on secure cloud providers with redundancy across multiple locations. The platform undergoes regular penetration testing and security audits. Enterprise plans offer additional protections like SAML SSO, data loss prevention integrations, and compliance management tools. Asana is compliant with SOC 2 Type II, GDPR, and can support HIPAA requirements for eligible customers."
    },
    {
      question: "How does Asana store data?",
      answer: "Asana stores data on enterprise-grade cloud infrastructure with redundancy and high availability. Data is distributed across multiple secure data centers to ensure reliability and fast access globally. All data is encrypted at rest using 256-bit encryption and during transmission using TLS protocols. Regular automated backups ensure data durability. Enterprise+ customers can choose specific geographic regions for data storage to meet compliance requirements. Asana maintains strict data handling policies and never sells customer data to third parties."
    },
    {
      question: "Will I be charged VAT/GST?",
      answer: "VAT (Value Added Tax) or GST (Goods and Services Tax) may apply depending on your billing location. Asana automatically calculates and applies the appropriate tax rate based on your address. The exact rate depends on local tax laws in your country or region. You'll see all applicable taxes in your billing summary before payment. If your organization is tax-exempt or has a valid VAT number, you can provide this information to Asana's billing team to adjust your invoices accordingly."
    },
    {
      question: "Does Asana offer a discount for nonprofits?",
      answer: "Yes! Asana offers a 50% discount on paid plans for qualified nonprofit organizations. To be eligible, your organization must be a registered nonprofit with valid tax-exempt status in your country. You'll need to verify your nonprofit status through documentation. The discount applies to Starter, Advanced, and Enterprise plans, making powerful project management tools more accessible to organizations making a positive impact. Visit Asana's nonprofit page to learn more and apply for the discount."
    },
    {
      question: "How do I cancel my Asana subscription or trial?",
      answer: "You can cancel your Asana subscription at any time through your account settings. For trials, simply let the trial period expire without entering payment information. If you have an active subscription, navigate to Admin Console > Billing > Cancel Subscription. Your access continues until the end of your current billing period. No refunds are provided for partial months, but you can continue using paid features until your subscription expires. After cancellation, your account reverts to the free Personal plan, and your data remains accessible."
    },
    {
      question: "What is your refund policy?",
      answer: "Asana operates on a no-refund policy for subscription payments. Once you've paid for a billing period (monthly or annual), that payment is non-refundable. However, you can cancel at any time, and you'll retain access to paid features through the end of your current billing period. For annual subscriptions, this means you'll have access for the full year you've paid for. If you have concerns about charges or believe there was a billing error, contact Asana's support team who can review your specific situation."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-7 h-7">
              <circle cx="100" cy="55" r="32" fill="#F06A6A"/>
              <circle cx="62" cy="125" r="32" fill="#F06A6A"/>
              <circle cx="138" cy="125" r="32" fill="#F06A6A"/>
            </svg>
            <span className="text-xl font-semibold text-gray-900">asana</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#product" className="text-gray-700 hover:text-gray-900 font-medium">Product</a>
            <a href="#solutions" className="text-gray-700 hover:text-gray-900 font-medium">Solutions</a>
            <a href="#learning" className="text-gray-700 hover:text-gray-900 font-medium">Learning & support</a>
            <a href="#pricing" className="text-gray-700 hover:text-gray-900 font-medium">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 font-semibold text-sm">
              Contact sales
            </button>
            <button className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 font-semibold text-sm">
              Get started
            </button>
          </div>
        </nav>
      </header>

      <section className="text-center py-16 px-4">
        <h1 className="text-5xl font-bold text-gray-900 mb-12">Pick the plan that fits your team</h1>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-4 gap-4 mb-16">
          <div className="border border-gray-300 rounded-lg p-5 bg-white">
            <h3 className="text-xl font-bold mb-2">Personal</h3>
            <p className="text-gray-600 text-sm mb-6 min-h-[48px]">For individuals and small teams looking to manage their tasks.</p>
            <div className="text-3xl font-bold mb-1">US$ 0</div>
            <p className="text-gray-600 text-xs mb-6">Free forever</p>
            <button className="w-full py-2.5 border-2 border-gray-900 rounded text-sm font-semibold hover:bg-gray-50 mb-6">
              Get started
            </button>
            <div className="pt-4 border-t border-gray-200">
              <h4 className="font-semibold mb-3 text-xs">Manage tasks and personal to-dos:</h4>
              <div className="space-y-2.5 text-xs">
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Collaborate with up to 10 teammates</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span className="underline">Unlimited tasks</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span className="underline">Unlimited projects</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Unlimited messages</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Activity logs</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Unlimited storage, 100MB max per file</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>List, board, and calendar views</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Basic search filters</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Status updates</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>iOS and Android mobile apps</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Time-tracking with integrations · <a href="#" className="underline">Learn more</a></span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>100+ free integrations with your favorite apps · <a href="#" className="underline">Learn more</a></span></div>
              </div>
            </div>
          </div>

          <div className="border border-gray-300 rounded-lg p-5 bg-white">
            <h3 className="text-xl font-bold mb-2">Starter</h3>
            <p className="text-gray-600 text-sm mb-6 min-h-[48px]">For growing teams that need to track their projects' progress and hit deadlines.</p>
            <div className="text-3xl font-bold mb-1">US$ 10.99</div>
            <p className="text-gray-600 text-xs mb-3">Per user, per month billed annually<br/>US$ 13.49 billed monthly</p>
            <button className="w-full py-2.5 bg-gray-900 text-white rounded text-sm font-semibold hover:bg-gray-800 mb-2">
              Get started
            </button>
            <a href="#" className="block text-center font-semibold text-xs hover:underline mb-4">Purchase now →</a>
            <div className="pt-4 border-t border-gray-200">
              <h4 className="font-semibold mb-3 text-xs">Everything in Personal, plus:</h4>
              <div className="space-y-2.5 text-xs">
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Asana AI</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>AI Studio (with additional credits for purchase)</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>No user seat limits</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span className="underline">Timeline and Gantt view</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span className="underline">Workflow builder</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Project dashboards</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Universal reporting</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span className="underline">Advanced search</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span className="underline">Custom fields</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span className="underline">Forms</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Unlimited automations</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Start dates and times</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Custom project templates</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Admin console</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Private teams and projects</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Unlimited free guests</span></div>
              </div>
            </div>
          </div>

          <div className="border border-gray-300 rounded-lg p-5 bg-white">
            <h3 className="text-xl font-bold mb-2">Advanced</h3>
            <p className="text-gray-600 text-sm mb-6 min-h-[48px]">For companies that need to manage a portfolio of work and goals across departments.</p>
            <div className="text-3xl font-bold mb-1">US$ 24.99</div>
            <p className="text-gray-600 text-xs mb-3">Per user, per month billed annually<br/>US$ 30.49 billed monthly</p>
            <button className="w-full py-2.5 border-2 border-gray-900 rounded text-sm font-semibold hover:bg-gray-50 mb-2">
              Get started
            </button>
            <a href="#" className="block text-center font-semibold text-xs hover:underline mb-4">Purchase now →</a>
            <div className="pt-4 border-t border-gray-200">
              <h4 className="font-semibold mb-3 text-xs">Everything in Starter, plus:</h4>
              <div className="space-y-2.5 text-xs">
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Asana AI</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>AI Studio (with additional credits for purchase)</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span className="underline">Goals</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span className="underline">Unlimited portfolios</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span className="underline">Workload</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Integrations with Salesforce, Tableau, and Power BI</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span className="underline">Forms branching and customization</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span className="underline">Approvals</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Proofing</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Lock custom fields</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span className="underline">Native time tracking</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Scaled security</span></div>
              </div>
            </div>
          </div>

          <div className="border border-gray-300 rounded-lg p-5 bg-white">
            <h3 className="text-xl font-bold mb-2">Enterprise</h3>
            <p className="text-gray-600 text-sm mb-6 min-h-[48px]">For companies that need to coordinate and automate complex work across departments, without limits.</p>
            <div className="text-base font-semibold my-6 h-10 flex items-center">Contact sales for pricing</div>
            <button className="w-full py-2.5 border-2 border-gray-900 rounded text-sm font-semibold hover:bg-gray-50 mb-6">
              Contact sales
            </button>
            <div className="pt-4 border-t border-gray-200">
              <h4 className="font-semibold mb-3 text-xs">Everything in Advanced, plus:</h4>
              <div className="space-y-2.5 text-xs">
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Asana AI</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>AI Studio (with additional credits for purchase)</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Workflow bundles</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Resource management</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>SAML</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Expedited user set up with SCM</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Service accounts</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Guest invite permissions</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Mobile app controls</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Admin announcements</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Project admin controls</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Team membership admin controls</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>Custom branding</span></div>
                <div className="flex items-start gap-2"><span className="text-green-600">✓</span><span>24/7 support</span></div>
              </div>
            </div>
          </div>
        </div>

        <div className="border border-gray-300 rounded-lg p-8 mb-16">
          <div className="flex gap-8">
            <div className="w-64 flex-shrink-0">
              <h2 className="text-2xl font-bold mb-4">Enterprise+</h2>
              <p className="text-gray-600 text-sm mb-6">For companies that need to meet strict compliance requirements with flexible, precise controls.</p>
              <button className="px-6 py-3 bg-gray-900 text-white rounded hover:bg-gray-800 font-semibold text-sm w-full">
                Contact sales
              </button>
            </div>
            
            <div className="flex-1">
              <h4 className="font-semibold mb-4 text-sm text-gray-600">Everything in Enterprise, plus:</h4>
              <div className="flex gap-8">
                <div className="flex-1 space-y-2.5 text-sm">
                  <div className="flex items-start gap-2"><span className="text-green-600 flex-shrink-0">✓</span><span>Asana AI</span></div>
                  <div className="flex items-start gap-2"><span className="text-green-600 flex-shrink-0">✓</span><span>AI Studio (with additional credits for purchase)</span></div>
                  <div className="flex items-start gap-2"><span className="text-green-600 flex-shrink-0">✓</span><span>Audit log API</span></div>
                  <div className="flex items-start gap-2"><span className="text-green-600 flex-shrink-0">✓</span><span>SIEM integration support</span></div>
                  <div className="flex items-start gap-2"><span className="text-green-600 flex-shrink-0">✓</span><span>Data loss prevention integration support</span></div>
                </div>
                
                <div className="flex-1 space-y-2.5 text-sm">
                  <div className="flex items-start gap-2"><span className="text-green-600 flex-shrink-0">✓</span><span>eDiscovery integration support</span></div>
                  <div className="flex items-start gap-2"><span className="text-green-600 flex-shrink-0">✓</span><span>Archiving integration support</span></div>
                  <div className="flex items-start gap-2"><span className="text-green-600 flex-shrink-0">✓</span><span>Managed workspaces</span></div>
                  <div className="flex items-start gap-2"><span className="text-green-600 flex-shrink-0">✓</span><span>Data residency, <span className="font-semibold">see requirements</span></span></div>
                  <div className="flex items-start gap-2"><span className="text-green-600 flex-shrink-0">✓</span><span>Enterprise Key Management, subject to eligibility</span></div>
                </div>
                
                <div className="flex-1 space-y-2.5 text-sm">
                  <div className="flex items-start gap-2"><span className="text-green-600 flex-shrink-0">✓</span><span>HIPAA compliance available, <span className="font-semibold">see requirements</span></span></div>
                  <div className="flex items-start gap-2"><span className="text-green-600 flex-shrink-0">✓</span><span>Trusted guest domains</span></div>
                  <div className="flex items-start gap-2"><span className="text-green-600 flex-shrink-0">✓</span><span>App management</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border border-gray-200 rounded-lg overflow-hidden mb-16">
          <div 
            className="flex justify-between items-center p-6 cursor-pointer hover:bg-gray-50"
            onClick={toggleCompare}
          >
            <h2 className="text-2xl font-bold">Compare all features</h2>
            <span className="text-2xl">{compareOpen ? '−' : '+'}</span>
          </div>
          {compareOpen && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="p-4 text-left font-semibold w-64"></th>
                    <th className="p-4 text-center font-semibold">Personal</th>
                    <th className="p-4 text-center font-semibold">Starter</th>
                    <th className="p-4 text-center font-semibold">Advanced</th>
                    <th className="p-4 text-center font-semibold">Enterprise</th>
                    <th className="p-4 text-center font-semibold">Enterprise+</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-gray-50">
                    <td className="p-4 font-bold text-base" colSpan={6}>Project management essentials</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Unlimited tasks</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Unlimited projects</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Unlimited comments</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Unlimited storage, 100MB max per file</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Unlimited messages</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Activity log</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Desktop app, iOS and Android mobile apps</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Recurring tasks</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Email and Slack widgets</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Multi-homed tasks (in projects)</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>

                  <tr className="bg-gray-50">
                    <td className="p-4 font-bold text-base" colSpan={6}>Asana AI</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">AI Studio (with additional credits for purchase)</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Smart root plan execution (in Asana and MS Teams)</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Smart editor</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Smart briefs</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Smart projects</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Smart rule creator</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Smart status on tasks and projects</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Smart status on portfolios and goals</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Smart summaries on portfolios</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Smart goals</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>

                  <tr className="bg-gray-50">
                    <td className="p-4 font-bold text-base" colSpan={6}>Views</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Project overview</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">List</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Boards</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Calendar</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">My tasks</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Inbox</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Timeline</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Gantt</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Goals</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Portfolios</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>

                  <tr className="bg-gray-50">
                    <td className="p-4 font-bold text-base" colSpan={6}>Workflows and automation</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Rules integrations (including Microsoft, Slack, and other everyday tools)</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Forms</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Templates and forms</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4">Task dependencies</td>
                    <td className="p-4 text-center"></td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                    <td className="p-4 text-center text-green-500 text-lg">✓</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-16 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Design AI workflows with AI Studio</h2>
            <p className="text-gray-600 mb-6">Let AI handle the busywork across your organization's critical use cases:</p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2">📋 Request tracking</li>
              <li className="flex items-center gap-2">🚀 Product launches</li>
              <li className="flex items-center gap-2">📢 Campaign management</li>
              <li className="flex items-center gap-2">👥 Resource management</li>
              <li className="flex items-center gap-2">🎯 Strategic planning</li>
            </ul>
            <p className="text-gray-600 mb-6">AI Studio is available on Starter, Advanced, Enterprise, and Enterprise+ plans.</p>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-black text-white rounded hover:bg-gray-800 font-semibold">
                See plans
              </button>
              <button className="px-6 py-3 border border-gray-300 rounded hover:bg-white font-semibold">
                Learn more
              </button>
            </div>
          </div>
          <div>
            <img 
              src="https://i.ibb.co/Z1tJGbg0/WEB-AI26-pricing-card-en-us-1.png" 
              alt="AI Studio workflow example" 
              className="w-full h-auto rounded-xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="border border-gray-200 rounded-lg p-8">
            <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded mb-4">ADD-ON</span>
            <h2 className="text-3xl font-bold mb-4">Compliance management</h2>
            <p className="text-gray-600 mb-6">Give your legal, IT, and security teams the tools they need to stay compliant and reduce risk.</p>
            <ul className="space-y-3 mb-6">
              <li>🔍 Track activity with detailed audit logs</li>
              <li>🔒 Enforce security policies at the network level</li>
              <li>💾 Preserve and export data for compliance needs</li>
            </ul>
            <p className="text-gray-600 mb-6">Available on Enterprise plans</p>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-black text-white rounded hover:bg-gray-800 font-semibold">
                Contact sales
              </button>
              <button className="px-6 py-3 border border-gray-300 rounded hover:bg-gray-50 font-semibold">
                Learn more
              </button>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-8">
            <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded mb-4">ADD-ON</span>
            <h2 className="text-3xl font-bold mb-4">Permissions management</h2>
            <p className="text-gray-600 mb-6">Let admins and IT easily manage user permissions, app usage, and mobile and guest access all in one secure place.</p>
            <ul className="space-y-3 mb-6">
              <li>👤 Define roles that match your org structure</li>
              <li>🎛️ Control access across apps, guests, and devices</li>
              <li>🛡️ Enforce content-sharing policies with precision</li>
            </ul>
            <p className="text-gray-600 mb-6">Available on Enterprise plans</p>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-black text-white rounded hover:bg-gray-800 font-semibold">
                Contact sales
              </button>
              <button className="px-6 py-3 border border-gray-300 rounded hover:bg-gray-50 font-semibold">
                Learn more
              </button>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-gray-50 py-16 px-4 text-center">
        <h2 className="text-3xl font-bold mb-12">Loved by 100,000+ organizations across the globe</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
          <div className="text-2xl font-bold text-gray-700">DANONE</div>
          <div className="text-2xl font-bold text-gray-700">Deloitte.</div>
          <div className="text-2xl font-bold text-gray-700">NASA</div>
          <div className="text-2xl font-bold text-gray-700">United Way</div>
          <div className="text-2xl font-bold text-gray-700">GE</div>
          <div className="text-2xl font-bold text-gray-700">USAID</div>
          <div className="text-2xl font-bold text-gray-700">NY Times</div>
          <div className="text-2xl font-bold text-gray-700">Spotify</div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-red-900 rounded-lg p-16 flex items-center justify-center h-96">
            <div className="text-8xl">🎁</div>
          </div>
          <div>
            <h2 className="text-4xl font-bold mb-6">50% off for nonprofits</h2>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">Your impact is important. Asana is excited to support nonprofit organizations with specialized plan pricing. Keep work simple, keep making an impact.</p>
            <button className="px-6 py-3 bg-black text-white rounded hover:bg-gray-800 font-semibold">
              Get started
            </button>
          </div>
        </div>
      </div>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
              <div
                className="flex justify-between items-center p-6 cursor-pointer hover:bg-gray-50"
                onClick={() => toggleFaq(index)}
              >
                <h3 className="text-lg font-semibold pr-4">{faq.question}</h3>
                <span className="text-2xl flex-shrink-0">{openFaqIndex === index ? '−' : '+'}</span>
              </div>
              {openFaqIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-red-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
          <div>
            <h4 className="font-semibold mb-4 text-sm">New to Asana?</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="#" className="hover:opacity-100">Product overview</a></li>
              <li><a href="#" className="hover:opacity-100">All features</a></li>
              <li><a href="#" className="hover:opacity-100">Latest feature release</a></li>
              <li><a href="#" className="hover:opacity-100">Pricing</a></li>
              <li><a href="#" className="hover:opacity-100">Starter plan</a></li>
              <li><a href="#" className="hover:opacity-100">Advanced plan</a></li>
              <li><a href="#" className="hover:opacity-100">Enterprise</a></li>
              <li><a href="#" className="hover:opacity-100">App integrations</a></li>
              <li><a href="#" className="hover:opacity-100">AI work management</a></li>
              <li><a href="#" className="hover:opacity-100">Project management</a></li>
              <li><a href="#" className="hover:opacity-100">Resource management</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Use cases</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="#" className="hover:opacity-100">Campaign management</a></li>
              <li><a href="#" className="hover:opacity-100">Content calendar</a></li>
              <li><a href="#" className="hover:opacity-100">Creative production</a></li>
              <li><a href="#" className="hover:opacity-100">Goal management</a></li>
              <li><a href="#" className="hover:opacity-100">New hire onboarding</a></li>
              <li><a href="#" className="hover:opacity-100">Organizational planning</a></li>
              <li><a href="#" className="hover:opacity-100">Product launches</a></li>
              <li><a href="#" className="hover:opacity-100">Resource planning</a></li>
              <li><a href="#" className="hover:opacity-100">Strategic planning</a></li>
              <li><a href="#" className="hover:opacity-100">Project intake</a></li>
              <li><a href="#" className="hover:opacity-100">All use cases</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Solutions</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="#" className="hover:opacity-100">Small business</a></li>
              <li><a href="#" className="hover:opacity-100">Marketing</a></li>
              <li><a href="#" className="hover:opacity-100">Operations</a></li>
              <li><a href="#" className="hover:opacity-100">IT</a></li>
              <li><a href="#" className="hover:opacity-100">Product</a></li>
              <li><a href="#" className="hover:opacity-100">Sales</a></li>
              <li><a href="#" className="hover:opacity-100">Healthcare</a></li>
              <li><a href="#" className="hover:opacity-100">Retail</a></li>
              <li><a href="#" className="hover:opacity-100">Education</a></li>
              <li><a href="#" className="hover:opacity-100">Nonprofits</a></li>
              <li><a href="#" className="hover:opacity-100">Startups</a></li>
              <li><a href="#" className="hover:opacity-100">All teams</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Resources</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="#" className="hover:opacity-100">Help Center</a></li>
              <li><a href="#" className="hover:opacity-100">Get support</a></li>
              <li><a href="#" className="hover:opacity-100">Asana Academy</a></li>
              <li><a href="#" className="hover:opacity-100">Certifications</a></li>
              <li><a href="#" className="hover:opacity-100">Forum</a></li>
              <li><a href="#" className="hover:opacity-100">Resource center</a></li>
              <li><a href="#" className="hover:opacity-100">Events and webinars</a></li>
              <li><a href="#" className="hover:opacity-100">Project templates</a></li>
              <li><a href="#" className="hover:opacity-100">Customer Success</a></li>
              <li><a href="#" className="hover:opacity-100">Developers and API</a></li>
              <li><a href="#" className="hover:opacity-100">Partners</a></li>
              <li><a href="#" className="hover:opacity-100">Sitemap</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Company</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="#" className="hover:opacity-100">About us</a></li>
              <li><a href="#" className="hover:opacity-100">Leadership</a></li>
              <li><a href="#" className="hover:opacity-100">Customers</a></li>
              <li><a href="#" className="hover:opacity-100">Careers</a></li>
              <li><a href="#" className="hover:opacity-100">Inside Asana</a></li>
              <li><a href="#" className="hover:opacity-100">Culture</a></li>
              <li><a href="#" className="hover:opacity-100">Press</a></li>
              <li><a href="#" className="hover:opacity-100">Investor relations</a></li>
              <li><a href="#" className="hover:opacity-100">Trust and security</a></li>
              <li><a href="#" className="hover:opacity-100">Privacy</a></li>
              <li><a href="#" className="hover:opacity-100">Supplier responsibility</a></li>
              <li><a href="#" className="hover:opacity-100">Sustainability and ESG</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-white border-opacity-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
                <circle cx="100" cy="55" r="32" fill="#ffffff"/>
                <circle cx="62" cy="125" r="32" fill="#ffffff"/>
                <circle cx="138" cy="125" r="32" fill="#ffffff"/>
              </svg>
              <span className="text-sm font-semibold">asana</span>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm opacity-90">
              <span>🌐 English</span>
              <div className="flex gap-4">
                <a href="#" className="hover:opacity-100">Terms & Privacy</a>
              </div>
            </div>

            <div className="flex gap-4 text-sm opacity-90">
              <a href="#" className="hover:opacity-100">Download on App Store</a>
              <a href="#" className="hover:opacity-100">Get it on Google Play</a>
            </div>
          </div>
          <p className="text-sm opacity-70 mt-6">© 2025 Asana, Inc.</p>
        </div>
      </footer>
    </div>
  );
}