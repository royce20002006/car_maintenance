'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Car extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Car.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'Owner',
        onDelete: 'CASCADE'
      })
      Car.hasMany(models.MaintenanceRecord, {
        foreignKey: 'carId',
        as: 'MaintenanceRecords',
        onDelete: 'CASCADE'
      })
    }
  }
  Car.init({
    make: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [2, 30],
      }
    },
    model: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [1, 256]
      }
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isNumeric: true
      }
    },
    carImg: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: '',
      validate: {
        len: [0, 255]
      }
    },
    nickname: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
            len: [1, 30]
        }
    },
    currentMileage: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            isNumeric: true
        }
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Car'
  });
  return Car;
};

