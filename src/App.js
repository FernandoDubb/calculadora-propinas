import React, { useState } from "react";
import { Form, Button, Container, Row, Col, Alert } from "react-bootstrap";

function App() {
  const [monto, setMonto] = useState("");
  const [porcentaje, setPorcentaje] = useState("");
  const [propina, setPropina] = useState(null);
  const [total, setTotal] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("");

  const calcularPropina = (e) => {
    e.preventDefault();

    // Validaciones
    if (!monto || monto <= 0) {
      setTipoMensaje("danger");
      setMensaje("Por favor, ingrese un monto válido.");
      return;
    }
    if (!porcentaje) {
      setTipoMensaje("danger");
      setMensaje("Seleccione un porcentaje de propina.");
      return;
    }

    const propinaCalculada = (monto * porcentaje) / 100;
    const totalFinal = parseFloat(monto) + propinaCalculada;

    setPropina(propinaCalculada.toFixed(2));
    setTotal(totalFinal.toFixed(2));

    setTipoMensaje("success");
    setMensaje(`Propina calculada con éxito.`);
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <h2 className="text-center mb-4">Calculadora de Propinas</h2>

          {mensaje && (
            <Alert
              variant={tipoMensaje}
              onClose={() => setMensaje("")}
              dismissible
            >
              {mensaje}
            </Alert>
          )}

          <Form onSubmit={calcularPropina}>
            <Form.Group className="mb-3">
              <Form.Label>Monto de la cuenta</Form.Label>
              <Form.Control
                type="number"
                placeholder="Ingrese el monto"
                value={monto}
                onChange={(e) => setMonto(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Porcentaje de propina</Form.Label>
              <div>
                {[10, 15, 20].map((p) => (
                  <Form.Check
                    key={p}
                    inline
                    label={`${p}%`}
                    type="radio"
                    name="propina"
                    value={p}
                    checked={porcentaje === p}
                    onChange={() => setPorcentaje(p)}
                  />
                ))}
              </div>
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100">
              Calcular
            </Button>
          </Form>

          {propina !== null && total !== null && (
            <div className="mt-4 p-3 border rounded text-center bg-light">
              <h5>Resultados:</h5>
              <p>Propina: <strong>L {propina}</strong></p>
              <p>Total a pagar: <strong>L {total}</strong></p>
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default App;
