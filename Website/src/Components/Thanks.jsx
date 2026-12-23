import Breadcrumbs from "./Breadcrumbs";

const ThankYou = () => {
    return (
      <div className="thank-you-page">
        <Breadcrumbs path="/ThanksPage" label="Thank you!" className="mb-5" />
        <h1>Thank you!</h1>
        <p>Your form was submitted successfully.</p>
      </div>
    );
  };
  
  export default ThankYou;
  