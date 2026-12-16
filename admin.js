// Read saved enquiries and display them on the dashboard
const STORAGE_KEY = "viguoEnquiries";
const enquiryList = document.getElementById("enquiryList");

function getEnquiries() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function displayEnquiries() {
  const enquiries = getEnquiries();

  document.getElementById("totalCount").textContent = enquiries.length;
  document.getElementById("designCount").textContent =
    enquiries.filter(item => item.service === "Web Design").length;
  document.getElementById("developmentCount").textContent =
    enquiries.filter(item => item.service === "Web Development").length;

  if (enquiries.length === 0) {
    enquiryList.innerHTML = '<div class="empty-state">No enquiries yet. Submit the contact form on the main website to test the dashboard.</div>';
    return;
  }

  enquiryList.innerHTML = enquiries.slice().reverse().map(item => `
    <article class="enquiry-card">
      <h3>${escapeHTML(item.name)}</h3>
      <p><strong>Email:</strong> ${escapeHTML(item.email)}</p>
      <p><strong>Service:</strong> ${escapeHTML(item.service)}</p>
      <p>${escapeHTML(item.message)}</p>
      <div class="enquiry-meta">Received: ${escapeHTML(item.date)}</div>
    </article>
  `).join("");
}

// Escape user-entered text before inserting it into the page
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

document.getElementById("clearButton").addEventListener("click", () => {
  const shouldClear = confirm("Delete all saved enquiries from this browser?");
  if (shouldClear) {
    localStorage.removeItem(STORAGE_KEY);
    displayEnquiries();
  }
});

displayEnquiries();
