import { deleteBtnVariant,cardVariant } from "../components/variants"
import {motion,AnimatePresence} from "framer-motion"
export function Todo({ box, toggle, inputRef, list, setInput, add, input, del }) {
    
    return (

        <div className="todo-body">
            <input type="text"
                className="border"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                ref={inputRef}
            />
            <button onClick={add}>Add</button>
            {}
            <p>Task done {box.length + "/" + list.length}</p>
            
            {list.map((el) => (
                <motion.div
                    key={el.id}
                    className="todo-input"
                    
                    layout
                    variants={cardVariant}
                    initial="hidden"
                    animate="visible"
                    exit="exit"

                >
                    
                    <p className="todo-text">{el.input}</p> 
                    <input
                        type="checkbox"
                        checked={el.completed}
                        onChange={() =>toggle(el.id)}
                    />
                    <motion.button
                        onClick={() => del(el.id)}
                    variants={deleteBtnVariant}
                        initial="hidden"
                        animate="visible"
                        whileHover="hover"
                        whileTap="tap"
                    >
                        Delete
                    </motion.button>
                    </motion.div>
                ))}
            

        </div>
    )
}