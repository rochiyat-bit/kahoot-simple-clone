// ParticipantAnswer Model

import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config';

interface ParticipantAnswerAttributes {
  id: string;
  participantId: string;
  questionId: string;
  answerId: string;
  responseTime: number;
  pointsEarned: number;
  isCorrect: boolean;
  answeredAt: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ParticipantAnswerCreationAttributes extends Optional<ParticipantAnswerAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class ParticipantAnswer extends Model<ParticipantAnswerAttributes, ParticipantAnswerCreationAttributes> implements ParticipantAnswerAttributes {
  public id!: string;
  public participantId!: string;
  public questionId!: string;
  public answerId!: string;
  public responseTime!: number;
  public pointsEarned!: number;
  public isCorrect!: boolean;
  public answeredAt!: Date;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ParticipantAnswer.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    participantId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'participants',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    questionId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'questions',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    answerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'answers',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    responseTime: {
      type: DataTypes.INTEGER,
      allowNull: false,
      comment: 'Response time in milliseconds',
    },
    pointsEarned: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    isCorrect: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
    answeredAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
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
    tableName: 'participant_answers',
    modelName: 'ParticipantAnswer',
    timestamps: true,
    indexes: [
      {
        fields: ['participantId'],
      },
      {
        fields: ['questionId'],
      },
      {
        fields: ['participantId', 'questionId'],
        unique: true,
      },
    ],
  }
);

export default ParticipantAnswer;
