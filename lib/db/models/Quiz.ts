// Quiz Model

import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config';

interface QuizAttributes {
  id: string;
  userId: string;
  title: string;
  description?: string;
  coverImage?: string;
  isPublic: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface QuizCreationAttributes extends Optional<QuizAttributes, 'id' | 'description' | 'coverImage' | 'createdAt' | 'updatedAt'> {}

class Quiz extends Model<QuizAttributes, QuizCreationAttributes> implements QuizAttributes {
  public id!: string;
  public userId!: string;
  public title!: string;
  public description?: string;
  public coverImage?: string;
  public isPublic!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Quiz.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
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
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [3, 100],
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
      validate: {
        len: [0, 500],
      },
    },
    coverImage: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    isPublic: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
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
    tableName: 'quizzes',
    modelName: 'Quiz',
    timestamps: true,
    indexes: [
      {
        fields: ['userId'],
      },
      {
        fields: ['isPublic'],
      },
    ],
  }
);

export default Quiz;
