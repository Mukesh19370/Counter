function Todo(){
    return(
        <section>
            <header>
                <h1>Todo List</h1>
            </header>
            <section>
                <form >
                    <div>
                        <input type="text" className="todo-input" autoComplete="off" />
                    </div>
                    <div>
                        <button type="submit" className="todo-btn">
                            Add Task
                        </button>
                    </div>
                </form>
            </section>
        </section>
    );
}
export default Todo;