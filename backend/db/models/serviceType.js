'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ServiceType extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      
      ServiceType.hasMany(models.MaintenanceRecord, {
        foreignKey: 'serviceTypeId',
        as: 'MaintenanceRecords',
        onDelete: 'CASCADE'
      })
    }
  }
  ServiceType.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        len: [2, 30],
        
      }
    },
    defaultIntervalMiles: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 0
      }
    },
    defaultIntervalMonths: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: {
        min: 0
      }
    },
  }, {
    sequelize,
    modelName: 'ServiceType'
  });
  return ServiceType;
};

