import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [firma, setFirma] = useState(null);
  const [certificado, setCertificado] = useState(null);
  const [certData, setCertData] = useState(null);

  useEffect(() => {
    if (window.fielnet) {
      const firmaInstance = new window.fielnet.Firma({
        subDirectory: "https://fondeadora.github.io/iqsec-demo-html/Scripts2",
        controller:
          "https://piloto-svi.iqsec.com.mx/certifiel_bus/wscfb_reportepki/",
        ajaxAsync: false,
      });

      console.log(firmaInstance);
      // Incluso con esta parte comentada, la app parece que crashea
      // firmaInstance?.readCertificate("cer");
      setFirma(firmaInstance);
    } else {
      console.error("fielnet no está disponible");
    }
  }, []);

  // Función para decodificar el certificado (equivalente a decodeCert del HTML)
  const decodeCert = () => {
    if (!firma) {
      alert("La librería de firma no está inicializada");
      return;
    }

    setCertData(null);

    // Usar la función decodeCertificate de la librería
    firma.decodeCertificate(certificado, false, function (cert) {
      if (cert.state === 0) {
        console.log("Certificado decodificado:", cert);
        setCertData(cert);
      } else {
        alert("Error: " + cert.description);
        console.error("Error decodificando certificado:", cert);
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    decodeCert();
  };

  const handleFileChange = (e) => {
    const cer = e.target.files[0];
    setCertificado(cer);
  };

  return (
    <div className="app">
      <h1>Decodificar Certificado</h1>
      <form onSubmit={handleSubmit}>
        <input type="file" accept=".cer" onChange={handleFileChange} />
        <button type="submit">Decodificar</button>
      </form>

      <code>{JSON.stringify(certData, null, 2)}</code>
    </div>
  );
}

export default App;
