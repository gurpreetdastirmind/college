export default function Privacy() {
  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold">Privacy Policy</h1>
        </div>
      </section>

      <div className="container-custom py-12 max-w-4xl bg-white rounded-lg shadow p-8 space-y-4 text-gray-700">
        <p className="text-sm text-gray-500">
          Last updated: [Insert approved date]
        </p>

        <h2 className="text-xl font-bold text-primary">1. Information We Collect</h2>
        <p>
          We collect details submitted voluntarily through admission forms, inquiry
          forms, and contact forms on this website, such as name, email address,
          phone number, and educational information.
        </p>

        <h2 className="text-xl font-bold text-primary">2. How We Use It</h2>
        <p>
          Information submitted through this website is used for admission
          enquiries, communication with applicants, and general college
          administration.
        </p>

        <h2 className="text-xl font-bold text-primary">3. Data Handling</h2>
        <p>
          We do not publish personal information submitted through this website.
          Access to submitted data is limited to authorised college staff for
          administrative purposes.
        </p>

        <h2 className="text-xl font-bold text-primary">4. Cookies</h2>
        <p>
          This website may use minimal cookies or browser storage to support
          basic functionality and improve user experience. You may disable
          cookies in your browser settings.
        </p>

        <h2 className="text-xl font-bold text-primary">5. Contact</h2>
        <p>
          For privacy-related queries, email:{' '}
          <a
            href="mailto:mtsmcldh@gmail.com"
            className="text-primary font-semibold underline"
          >
            mtsmcldh@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
}