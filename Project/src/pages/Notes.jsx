import { motion } from "framer-motion"
import { deleteBtnVariant,cardVariant } from "../components/variants"

export function Notes({ note, setInput, add, input, del, inputRef }) {

    return (
        <div className="note">
            <textarea type="text"
                className="note-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                ref={inputRef}
            />
            <motion.button
                 variants={deleteBtnVariant}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                whileTap="tap"
                        onClick={add}
              
            >Add
            </motion.button>
            <div className="note-sec">

            {note.map((el) => (
                <div key={el.id}
                    className="note-text"
                
      variants={cardVariant}
      initial="hidden"
      animate="visible"
      exit="exit">
                        
                    
                    <div>{el.input}</div> 
                    <motion.button
                    variants={deleteBtnVariant}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                whileTap="tap"
                        onClick={() => del(el.id)}>
                        delete
                    </motion.button>
                </div>
                
                ))}
            </div>
            

        </div>
    )
}