import React from "react";

const AboutPage = () => {
  return (
    <div className="max-w-3xl mx-auto py-16 px-4">
      <h1 className="text-4xl font-bold text-orange-600 mb-6">
        About NextBazaar
      </h1>
      <p className="text-lg text-gray-700 mb-4">
        Welcome to{" "}
        <span className="font-semibold text-orange-500">NextBazaar</span>! We are
        dedicated to bringing you the best products at unbeatable prices. Our
        mission is to make online shopping easy, fast, and enjoyable for everyone
        in Bangladesh and beyond.
      </p>
      <p className="text-gray-600 mb-4">
        <b>Why choose us?</b>
        <ul className="list-disc ml-6 mt-2">
          <li>Wide range of quality products</li>
          <li>Fast and reliable delivery</li>
          <li>Secure payment options</li>
          <li>Excellent customer support</li>
        </ul>
      </p>
      <p className="text-gray-600">
        Thank you for choosing NextBazaar. Happy shopping!
      </p>
    </div>
  );
};

export default AboutPage;