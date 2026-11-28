const db = require("../../config/db");

exports.obtenerUsuariosRepository = async () => {
  const queryText = "SELECT * FROM users";
  const { rows } = await db.query(queryText);

  return rows;
};

// obtenerUsuarios();

exports.obtenerUsuarioPorIdRepository = async (id) => {
  try {
    const queryText = "SELECT * FROM users WHERE id = $1";
    const { rows } = await db.query(queryText, [id]);

    // return console.log(rows);
    return rows;
  } catch (error) {
    // console.log(error.message);
    return 1;
  }
};

// obtenerUsuarioPorId("5494d975-fda2-4224-8e94-6e87788485b5");

exports.crearUsuarioRepository = async ({
  username,
  email,
  hashPassword,
  fullname,
}) => {
  try {
    const queryText =
      "INSERT INTO users (username, email, password, fullname) VALUES ($1,$2,$3,$4) RETURNING username, email, fullname";

    const { rows } = await db.query(queryText, [
      username,
      email,
      hashPassword,
      fullname,
    ]);

    // return console.log(rows);
    return rows;
  } catch (error) {
    // return error.message;
    return 1;
  }
};

// crearUsuario({
//   username: "iVlad",
//   email: "hrdr19952@gmail.com",
//   password: "claveSuperSecreta69",
//   fullname: "Hector Diaz Rafael Rodriguez",
// });

exports.editarUsuarioRepository = async ({
  username,
  email,
  password,
  fullname,
  id,
}) => {
  try {
    const queryText =
      "UPDATE users SET username = $1, email = $2, password = $3, fullname = $4 WHERE id = $5 RETURNING username, email, fullname";
    const { rows } = await db.query(queryText, [
      username,
      email,
      password,
      fullname,
      id,
    ]);

    // return console.log("USUARIO MODIFICADO CORRECTAMENTE");
    return rows;
  } catch (error) {
    // console.log(error.message);
    return 1;
  }
};

// editarUsuario({
//   username: "FlaquitoLoco",
//   email: "hrdr19953@gmail.com",
//   password: "passwordSuperSecret3",
//   fullname: "Helen Diaz Gabriela Rodriguez",
//   id: "5f33fb1c-62a0-42ee-aa5b-92ac837e98ea",
// });

exports.cambiarActividadRepository = async ({ activo, id }) => {
  try {
    const queryText =
      "UPDATE users SET isActive = $1 WHERE id = $2 RETURNING isActive";
    const { rows } = await db.query(queryText, [activo, id]);

    // return console.log("actividad actualizada");
    return rows;
  } catch (error) {
    // return console.log(error.message);
    return 1;
  }
};

// cambiarActividad({ activo: true, id: "5494d975-fda2-4224-8e94-6e87788485b5" });

exports.eliminarUsuarioRepository = async (id) => {
  try {
    const queryText = "DELETE FROM users WHERE id = $1";
    const { rows } = db.query(queryText, [id]);

    // console.log("Usuario eliminado correctamente");
    return rows;
  } catch (error) {
    // return console.log(error.message);
    return 1;
  }
};

// eliminarUsuario("5f33fb1c-62a0-42ee-aa5b-92ac837e98ea");

// hashPassword = async (pass) => {
//   const salt = 10;
//   const hashPassword = await bcrypt.hash(pass, salt);
//   console.log(hashPassword);
//   return;
// };

// hashPassword("321654");
