export function trackLaboratoryContact(method) {
  window.dataLayer ||= [];
  window.dataLayer.push({
    event: method === "enquiry_form" ? "laboratory_enquiry_submit" : "laboratory_contact_click",
    contact_method: method,
  });
}
