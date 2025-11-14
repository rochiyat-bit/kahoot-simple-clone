// GameSession Model

import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config';

interface GameSessionAttributes {
  id: string;
  quizId: string;
  userId: string;
  gamePin: string;
  status: 'lobby' | 'in_progress' | 'completed';
  currentQuestionIndex: number;
  questionStartedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

interface GameSessionCreationAttributes extends Optional<GameSessionAttributes, 'id' | 'questionStartedAt' | 'createdAt' | 'updatedAt'> {}

class GameSession extends Model<GameSessionAttributes, GameSessionCreationAttributes> implements GameSessionAttributes {
  public id!: string;
  public quizId!: string;
  public userId!: string;
  public gamePin!: string;
  public status!: 'lobby' | 'in_progress' | 'completed';
  public currentQuestionIndex!: number;
  public questionStartedAt?: Date;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

GameSession.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    quizId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'quizzes',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    gamePin: {
      type: DataTypes.STRING(6),
      allowNull: false,
      unique: true,
      validate: {
        is: /^\d{6}$/,
      },
    },
    status: {
      type: DataTypes.ENUM('lobby', 'in_progress', 'completed'),
      allowNull: false,
      defaultValue: 'lobby',
    },
    currentQuestionIndex: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    questionStartedAt: {
      type: DataTypes.DATE,
      allowNull: true,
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
    tableName: 'game_sessions',
    modelName: 'GameSession',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['gamePin'],
      },
      {
        fields: ['status'],
      },
      {
        fields: ['userId'],
      },
    ],
  }
);

export default GameSession;
