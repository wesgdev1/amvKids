/* eslint-disable react/prop-types */
import { Card, Col, Form } from "react-bootstrap";
import {
  BtnDangerSubmitStyled,
  BtnSubmitStyled,
  ButtonCountStyled,
  CardStoreStyle,
} from "./StyledComponents";
import { useCounter } from "../../hooks/useCounter";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../store";
import Swal from "sweetalert2";
import { useContext, useState } from "react";
import { AuthContext } from "../../auth/context/AuthContext";
import { useLocation } from "react-router-dom";

export const ControlProduct = ({ data }) => {
  const location = useLocation();
  const isNoAuthRoute = location.pathname.includes("productosNoAuth");
  const { user } = useContext(AuthContext);
  const { dispatch, state } = useCart();
  const navigate = useNavigate();
  const handleReturn = () => {
    navigate("/productos");
  };
  const [size, setSize] = useState(null);
  const [maxValue, setMaxValue] = useState(data.totalStocks);

  const { counter, increment, decrement, reset } = useCounter(1, maxValue);

  const hanldeClickSuccess = () => {
    // if (!user) {
    //   navigate("/login");
    //   return;
    // }

    if (size === null) {
      Swal.fire({
        icon: "error",
        title: "Seleccione una talla",
        showConfirmButton: true,
        confirmButtonText: "Aceptar",
      });
      return;
    }

    // Lógica específica para clientes con restricción de cantidad
    if (
      user?.tipoUsuario === "Cliente" &&
      user?.email !== "whatsappcliente@gmail.com"
    ) {
      const totalItemsInCart = state.reduce(
        (acc, currentItem) => acc + currentItem.quantity,
        0
      );

      if (totalItemsInCart + counter > 5) {
        Swal.fire({
          icon: "error",
          title: "No puedes agregar más de 5 pares al carrito.",
          text: "Los clientes pueden agregar un máximo de 5 pares. Si deseas comprar más, por favor contacta a un asesor.",
          showConfirmButton: true,
          confirmButtonText: "Aceptar",
        });
        return;
      }
    }

    // Si todas las validaciones pasan (o no aplican), agregar al carrito
    dispatch({
      type: "ADD_TO_CART",
      payload: {
        item: data,
        quantity: counter,
        size: size,
      },
    });

    Swal.fire({
      icon: "success",
      title: "Producto agregado al carrito",
      showConfirmButton: true,
      confirmButtonText: "Aceptar",
    });
    reset();
  };

  const handleChange = (e) => {
    setSize(e.target.value);
    console.log(e.target.value);
    console.log(data.stocks);
    const stock = data.stocks.find((stock) => stock.size == e.target.value);
    console.log(stock);
    setMaxValue(stock.quantity);
    console.log(maxValue);
    reset();
  };

  const formatAlliancePriceCode = (price) => {
    if (typeof price !== "number" || isNaN(price))
      return "Código no disponible";

    const priceCodes = {
      10000: "H",
      20000: "E",
      30000: "R",
      40000: "M",
      50000: "A",
      60000: "N",
      70000: "I",
      80000: "T",
      90000: "O",
    };

    return priceCodes[price]
      ? `Código Precio: ${priceCodes[price]}`
      : "Código no disponible";
  };

  return (
    <CardStoreStyle className="d-flex mb-3 px-5  ">
      <Card.Body className="d-flex justify-content-between flex-wrap flex-col ">
        <Card.Title className="text-center">
          {data.name} - {data.color}
        </Card.Title>
        <hr />

        <Col>
          <Card.Text>
            <div className="flex items-center justify-center gap-4">
              <div>
                <div>Precio</div>
                <div className="fs-4">
                  {user?.tipoUsuario === "Tienda Aliada" ? (
                    <>
                      {formatAlliancePriceCode(
                        data.isPromoted && data.pricePromoted > 0
                          ? data.pricePromoted
                          : data.price
                      )}
                    </>
                  ) : data.isPromoted && data.pricePromoted > 0 ? (
                    <>${data.pricePromoted.toLocaleString("es-CO")}</>
                  ) : isNoAuthRoute ? (
                    <>${data.normalPrice.toLocaleString("es-CO")}</>
                  ) : (
                    <>${data.price.toLocaleString("es-CO")}</>
                  )}
                  {/* {data.isPromoted && data.pricePromoted > 0 ? (
                    <>${data.pricePromoted.toLocaleString("es-CO")}</>
                  ) : isNoAuthRoute ? (
                    <>${data.normalPrice.toLocaleString("es-CO")}</>
                  ) : (
                    <>${data.price.toLocaleString("es-CO")}</>
                  )} */}
                </div>
              </div>
              <Form.Select
                size="md"
                onChange={handleChange}
                value={size}
                style={{
                  width: "50%",
                }}
              >
                <option>Talla</option>
                {/* {data.stocks.map((option, index) => (
                  <option key={index} value={option.size}>
                    {option.size}
                  </option>
                ))} */}

                {data.stocks.map((option, index) => {
                  if (option.quantity > 0) {
                    return (
                      <option key={index} value={option.size}>
                        {option.size}
                      </option>
                    );
                  }
                })}
              </Form.Select>
            </div>

            <div>
              <div className="pt-4  d-flex justify-content-center">
                <ButtonCountStyled
                  onClick={() => {
                    decrement(1);
                  }}
                  disabled={size === null}
                  className="border px-3"
                  variant="light"
                >
                  -
                </ButtonCountStyled>
                <div className="px-3 pt-2">{counter}</div>
                <ButtonCountStyled
                  onClick={() => {
                    increment(1);
                  }}
                  disabled={size === null}
                  className=" border px-3"
                  variant="light"
                >
                  +
                </ButtonCountStyled>
              </div>
            </div>
          </Card.Text>
        </Col>
      </Card.Body>

      <div className="d-flex gap-3 ">
        {user ? (
          user.tipoUsuario === "Admin" ? null : (
            <BtnSubmitStyled onClick={hanldeClickSuccess} width="100%">
              Agregar al carrito
            </BtnSubmitStyled>
          )
        ) : (
          <BtnSubmitStyled onClick={hanldeClickSuccess} width="100%">
            Agregar al carrito
          </BtnSubmitStyled>
        )}
        {/* <BtnSubmitStyled onClick={hanldeClickSuccess} width="100%">
          Agregar al carrito
        </BtnSubmitStyled> */}

        <BtnDangerSubmitStyled onClick={handleReturn} width="100%">
          Volver
        </BtnDangerSubmitStyled>
      </div>
    </CardStoreStyle>
  );
};
