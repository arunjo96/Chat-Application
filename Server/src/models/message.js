
import {Schema, model} from 'mongoose';


const messageSchema = new Schema({
    user: {
        type: String,
        enum: ['user', 'assistant'],
        required: true,
    },
    
    text: {
        type: String,
        required: true,
    },
    time: {
        type: Date,
        default: Date.now
    },

},{ timestamps: true });

const Message = model('Message', messageSchema);

export default Message;