// Question Model

import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config';

interface QuestionAttributes {
  id: string;
  quizId: string;
  questionText: string;
  questionType: 'multiple_choice' | 'true_false';
  timeLimit: number;
  points: number;
  imageUrl?: string;
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface QuestionCreationAttributes extends Optional<QuestionAttributes, 'id' | 'imageUrl' | 'createdAt' | 'updatedAt'> {}

class Question extends Model<QuestionAttributes, QuestionCreationAttributes> implements QuestionAttributes {
  public id!: string;
  public quizId!: string;
  public questionText!: string;
  public questionType!: 'multiple_choice' | 'true_false';
  public timeLimit!: number;
  public points!: number;
  public imageUrl?: string;
  public order!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Question.init(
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
    questionText: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    questionType: {
      type: DataTypes.ENUM('multiple_choice', 'true_false'),
      allowNull: false,
      defaultValue: 'multiple_choice',
    },
    timeLimit: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 30,
      validate: {
        isIn: [[10, 20, 30, 60, 90, 120]],
      },
    },
    points: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1000,
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: true,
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
    tableName: 'questions',
    modelName: 'Question',
    timestamps: true,
    indexes: [
      {
        fields: ['quizId', 'order'],
      },
    ],
  }
);

export default Question;
