import React from "react";

const FAQSection = () => {
  return (
    <div className="w-11/12 mx-auto">
      <h1 className="text-2xl md:text-4xl font-bold text-center mb-12 text-blue-600">
        Frequently Asked Questions
      </h1>
      <div className="join join-vertical bg-base-100 lg:w-7xl lg:pl-40 mx-auto mb-11">
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" defaultChecked />
          <div className="collapse-title font-semibold">
            1. How can I pay a bill on QuickBills?
          </div>
          <div className="collapse-content text-sm">
            After logging in, go to the "My Bills" page and click the “Pay Bill”
            button next to the bill you want to pay.
          </div>
        </div>
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" />
          <div className="collapse-title font-semibold">
            2. How will I know if my bill payment was successful?
          </div>
          <div className="collapse-content text-sm">
            A green check mark (✅) will appear on the bill card once the
            payment is successfully completed.
          </div>
        </div>
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" />
          <div className="collapse-title font-semibold">
            3. Can I pay the same bill more than once?
          </div>
          <div className="collapse-content text-sm">
            No, to avoid duplicate payments, once a bill is paid, the payment
            option is disabled for that bill.
          </div>
        </div>
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" />
          <div className="collapse-title font-semibold">
            4. I forgot my password. What should I do?
          </div>
          <div className="collapse-content text-sm">
            Click on “Forgot Password?” on the Login page and enter your email.
            A reset link will be sent to your inbox.
          </div>
        </div>
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" />
          <div className="collapse-title font-semibold">
            5. How can I update my profile information?
          </div>
          <div className="collapse-content text-sm">
            Go to the “My Profile” page and click the “Update” button to change
            your name and photo URL.
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;
