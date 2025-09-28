import mongoose from 'mongoose'

const noteSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, 'Note text is required'],
    trim: true,
    maxlength: [250, 'Note cannot exceed 250 characters']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
})


noteSchema.pre('save', function(next) {
  this.updatedAt = Date.now()
  next()
})


noteSchema.statics.getAllNotes = function() {
  return this.find().sort({ createdAt: -1 })
}


noteSchema.methods.getInfo = function() {
  return {
    id: this._id,
    text: this.text,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt
  }
}

export default mongoose.model('Note', noteSchema)