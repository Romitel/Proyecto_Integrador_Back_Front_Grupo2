const usuariosRepo = require("../repository/usuariosRepository");
const bcrypt = require("bcrypt");

obtenerUsuariosService = async () => {
  try {
    const usuarios = await usuariosRepo.obtenerUsuariosRepository();
    return console.log(usuarios);
  } catch (error) {
    console.log(error);
  }
};

// obtenerUsuariosService();

obtenerUsuarioPorIdService = async (id) => {
  try {
    const usuario = await usuariosRepo.obtenerUsuarioPorIdRepository(id);
    return console.log(usuario);
  } catch (error) {
    console.log(error);
  }
};

// obtenerUsuarioPorIdService("f031b92a-d3f5-403f-bd56-133c9d4e9854");

crearUsuarioService = async ({ username, email, password, fullname }) => {
  /** DEBO PASAR ESTE HASH A EL SERVICE */
  const salt = 10;
  const hashPassword = await bcrypt.hash(password, salt);

  try {
    const result = await usuariosRepo.crearUsuarioRepository({
      username,
      email,
      hashPassword,
      fullname,
    });

    return console.log(result, "usuario creado correctamente");
  } catch (error) {
    console.log(error);
  }
};

crearUsuarioService({
  username: "Debo",
  email: "debora@gmail.com",
  password: "321654pass",
  fullname: "Debora D'Arena",
});

// editarUsuarioService = async () => {};
// cambiarActividadService = async () => {};

eliminarUsuarioService = async (id) => {
  try {
    await usuariosRepo.eliminarUsuarioRepository(id);

    return console.log("El usuario se elimino correctamente");
  } catch (error) {
    console.log(error);
  }
};

// eliminarUsuarioService("12321");
