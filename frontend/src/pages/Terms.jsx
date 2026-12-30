export default function Terms() {
  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold">Terms of Use</h1>
        </div>
      </section>

      <div className="container-custom py-12 max-w-4xl bg-white rounded-lg shadow p-8 space-y-4 text-gray-700">
        <p className="text-sm text-gray-500">
          Last updated: [Insert approved date]
        </p>

        <h2 className="text-xl font-bold text-primary">1. Website Use</h2>
        <p>
          This website is maintained by Master Tara Singh Memorial College for
          Women, Ludhiana. Information is provided for general information
          regarding the college, its courses, and admission activities.
        </p>

        <h2 className="text-xl font-bold text-primary">2. Accuracy of Information</h2>
        <p>
          While care is taken to keep information updated, admission details,
          schedules, fees, and eligibility are subject to change and should be
          confirmed with the college office.
        </p>

        <h2 className="text-xl font-bold text-primary">3. Online Forms</h2>
        <p>
          Submission of admission or inquiry forms does not guarantee admission.
          Final admission is subject to eligibility and merit as per college and
          Panjab University norms.
        </p>

        <h2 className="text-xl font-bold text-primary">4. Fee Payment</h2>
        <p>
          For fee payment and refund information, contact the college office.
        </p>

        <h2 className="text-xl font-bold text-primary">5. Changes</h2>
        <p>
          The college reserves the right to modify website content and these
          terms without prior notice.
        </p>

        <h2 className="text-xl font-bold text-primary">6. Jurisdiction</h2>
        <p>
          Any disputes will be subject to Ludhiana/Punjab jurisdiction only.
        </p>

        <h2 className="text-xl font-bold text-primary">7. Contact</h2>
        <p>
          For general enquiries, email:{' '}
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