import jsPDF from "jspdf";
import Navbar from "../components/Navbar";

function Reports() {
  const downloadProjectPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("ProjectGenie AI Report", 20, 20);

    doc.setFontSize(12);
    doc.text("Project Title: Smart Portfolio Builder", 20, 40);
    doc.text("Branch: CSE", 20, 50);
    doc.text("Technology: React, Node.js, Firebase", 20, 60);

    doc.text(
      "Abstract: A platform that helps students build professional portfolios.",
      20,
      80
    );

    doc.save("Project_Report.pdf");
  };

  const downloadHistoryPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("Project History", 20, 20);

    doc.setFontSize(12);

    doc.text("1. Smart Portfolio Builder", 20, 40);
    doc.text("2. AI Smart Attendance System", 20, 50);
    doc.text("3. Cyber Threat Detection System", 20, 60);

    doc.save("Project_History.pdf");
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          background: "#f3f4f6",
          padding: "40px",
        }}
      >
        <h1>📄 Reports Center</h1>

        <p
          style={{
            color: "#6b7280",
            marginBottom: "30px",
          }}
        >
          Download project reports and history reports.
        </p>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={downloadProjectPDF}
            style={{
              padding: "15px 30px",
              background: "#16a34a",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            📄 Download Project PDF
          </button>

          <button
            onClick={downloadHistoryPDF}
            style={{
              padding: "15px 30px",
              background: "#f59e0b",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            📚 Export History PDF
          </button>
        </div>
      </div>
    </>
  );
}

export default Reports;