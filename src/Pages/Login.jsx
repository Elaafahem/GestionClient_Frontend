// import React, { useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [formData, setFormData] = useState({
//     login: "",
//     password: "",
//   });

//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const { login, password } = formData;

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Validation de base
//     if (!login || !password) {
//       setError("Tous les champs sont obligatoires !");
//       return;
//     }

//     try {
//       const response = await fetch(
//         `http://localhost:8090/api/login?username=${login}&motDePasse=${password}`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//         }
//       );

//       if (!response.ok) {
//         throw new Error("Login ou mot de passe incorrect !");
//       }

//       const data = await response.json();

//       // Afficher les données dans la console
//       console.log("Données récupérées depuis le serveur :", data);

//       // Stocker les informations dans le localStorage
//       localStorage.setItem("username", data.username);
//       localStorage.setItem("role", data.role);

//       // Rediriger vers la page dashboard
//       navigate("/dashboard");
//     } catch (err) {
//       setError(err.message || "Une erreur est survenue !");
//     }
//   };

//   return (
//     <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
//       <div
//         className="card shadow-lg p-4"
//         style={{ maxWidth: "400px", width: "100%" }}
//       >
//         <h2 className="text-center mb-4">Connectez-vous à votre compte</h2>
//         <form onSubmit={handleSubmit}>
//           {error && <div className="alert alert-danger">{error}</div>}
//           <div className="form-group mb-3">
//             <label htmlFor="login" className="form-label">
//               Login
//             </label>
//             <input
//               type="text"
//               className="form-control"
//               id="login"
//               name="login"
//               value={login}
//               onChange={handleInputChange}
//               placeholder="Entrez votre login"
//               required
//             />
//           </div>
//           <div className="form-group mb-3">
//             <label htmlFor="password" className="form-label">
//               Mot de passe
//             </label>
//             <input
//               type="password"
//               className="form-control"
//               id="password"
//               name="password"
//               value={password}
//               onChange={handleInputChange}
//               placeholder="Entrez votre mot de passe"
//               required
//             />
//           </div>
//           <button
//             type="submit"
//             className="btn btn-primary w-100"
//             style={{ transition: "transform 0.2s" }}
//             onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
//             onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
//           >
//             Se connecter
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }
