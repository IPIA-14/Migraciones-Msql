'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Partido extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Partido.init({
    campeonatoId: DataTypes.STRING,
    equipoLocalId: DataTypes.STRING,
    equipoVisitanteId: DataTypes.STRING,
    fecha: DataTypes.DATE,
    resultado: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Partido',
  });
  return Partido;
};