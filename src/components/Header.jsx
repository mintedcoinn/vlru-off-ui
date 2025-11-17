import logo from '/src/assets/logo.svg';
import entrance from '/src/assets/entrance.svg'

function Header() {
    return (
        <header className="w-full">
            <div className="max-w-6xl mx-auto px-4">
                <div className="py-4">
                    <section className="flex justify-between items-center">
                        <section className="flex items-center">
                            <a href="https://www.vl.ru">
                                <img
                                    src={logo}
                                    className="h-15 w-[115px] flex-shrink-0"
                                />
                            </a>
                            <a href="https://www.vl.ru/off/" className="flex flex-col ml-3">
                                <span className="font-bold text-sm">Отключение воды и света</span>
                                <span className="text-xs">Владивостока</span>
                            </a>
                        </section>

                        <div className="flex items-center">
                            <span className="text-gray-600 text-sm">
                                войти
                            </span>
                            <img
                                src={entrance}
                                className="h-[15px] w-[15px] flex-shrink-0 ml-2"
                            />
                        </div>
                    </section>
                </div>

                <div className="w-full border-t border-gray-300"></div>
            </div>
        </header>
    );
}

export default Header;