import mongoose, { Document, Schema } from 'mongoose';

// 👈 Interface para subtarea
export interface ISubtask {
  _id: mongoose.Types.ObjectId;
  title: string;
  completed: boolean;
}

export interface ITask extends Document {
  title: string;
  description?: string;
  completed: boolean;
  category?: string;
  priority: 'low' | 'medium' | 'high';
  dueDate?: Date;
  subtasks: ISubtask[]; // 👈 nuevo
  user: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

// 👈 Schema de subtarea
const subtaskSchema = new Schema<ISubtask>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: [100, 'La subtarea no puede exceder 100 caracteres']
    },
    completed: {
      type: Boolean,
      default: false
    }
  },
  { _id: true }
);

const taskSchema = new Schema<ITask>(
  {
    title: {
      type: String,
      required: [true, 'El título es obligatorio'],
      trim: true,
      minlength: [3, 'El título debe tener al menos 3 caracteres'],
      maxlength: [100, 'El título no puede exceder 100 caracteres']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'La descripción no puede exceder 500 caracteres']
    },
    completed: {
      type: Boolean,
      default: false
    },
    category: {
      type: String,
      trim: true,
      maxlength: [30, 'La categoría no puede exceder 30 caracteres']
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    },
    dueDate: {
      type: Date
    },
    subtasks: {           // 👈 nuevo
      type: [subtaskSchema],
      default: []
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  {
    timestamps: true
  }
);

taskSchema.index({ user: 1, completed: 1 });
taskSchema.index({ user: 1, createdAt: -1 });

export default mongoose.model<ITask>('Task', taskSchema);