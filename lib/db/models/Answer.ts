// Answer Model

import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config';

interface AnswerAttributes {
  id: string;
  questionId: string;
  answerText: string;
  isCorrect: boolean;
  color: 'red' | 'blue' | 'yellow' | 'green';
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AnswerCreationAttributes extends Optional<AnswerAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class Answer extends Model<AnswerAttributes, AnswerCreationAttributes> implements AnswerAttributes {
  public id!: string;
  public questionId!: string;
  public answerText!: string;
  public isCorrect!: boolean;
  public color!: 'red' | 'blue' | 'yellow' | 'green';
  public order!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Answer.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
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
    answerText: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    isCorrect: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    color: {
      type: DataTypes.ENUM('red', 'blue', 'yellow', 'green'),
      allowNull: false,
    },
    order: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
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
    tableName: 'answers',
    modelName: 'Answer',
    timestamps: true,
    indexes: [
      {
        fields: ['questionId', 'order'],
      },
    ],
  }
);

export default Answer;
