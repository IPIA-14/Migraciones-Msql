'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Jugador extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Jugador.init({
    nombre: DataTypes.STRING,
    edad: DataTypes.STRING,
    equipo_id: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Jugador',
  });
  return Jugador;
};