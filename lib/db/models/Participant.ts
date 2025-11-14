// Participant Model

import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config';

interface ParticipantAttributes {
  id: string;
  gameSessionId: string;
  nickname: string;
  avatar: string;
  totalScore: number;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ParticipantCreationAttributes extends Optional<ParticipantAttributes, 'id' | 'totalScore' | 'isActive' | 'createdAt' | 'updatedAt'> {}

class Participant extends Model<ParticipantAttributes, ParticipantCreationAttributes> implements ParticipantAttributes {
  public id!: string;
  public gameSessionId!: string;
  public nickname!: string;
  public avatar!: string;
  public totalScore!: number;
  public isActive!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Participant.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    gameSessionId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'game_sessions',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    nickname: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [3, 20],
        is: /^[a-zA-Z0-9 ]+$/,
      },
    },
    avatar: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        is: /^avatar-(1[0-9]|20|[1-9])$/,
      },
    },
    totalScore: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'participants',
    modelName: 'Participant',
    timestamps: true,
    indexes: [
      {
        fields: ['gameSessionId'],
      },
      {
        fields: ['gameSessionId', 'nickname'],
        unique: true,
      },
    ],
  }
);

export default Participant;
