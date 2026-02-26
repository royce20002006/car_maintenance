'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class MaintenanceRecord extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      
      MaintenanceRecord.belongsTo(models.ServiceType, {
        foreignKey: 'serviceTypeId',
        as: 'ServiceType',
        onDelete: 'CASCADE'
      })

      MaintenanceRecord.belongsTo(models.Car, {
        foreignKey: 'carId',
        as: 'Car',
        onDelete: 'CASCADE'
    })

    }
  }
  MaintenanceRecord.init({
    carId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    serviceTypeId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      
    },
    mileage: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 0
        }
    },
    cost: {
        type: DataTypes.FLOAT,
        allowNull: true
    },
    notes: {
        type: DataTypes.STRING,
        validate: {
            len: [0,255]
        }
    }
  }, {
    sequelize,
    modelName: 'MaintenanceRecord'
  });
  return MaintenanceRecord;
};

