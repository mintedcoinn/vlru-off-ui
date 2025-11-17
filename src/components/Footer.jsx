import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200 mt-8">
            <div className="max-w-6xl mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-3">Разделы</h3>
                        <ul className="space-y-2">
                            <li>
                                <a
                                    href="https://www.vl.ru/off/"
                                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                    Главная
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.vl.ru/off/o/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                    Показания счетчиков
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.vl.ru/off/o/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                    Уведомления об отключениях в мобильный
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.vl.ru/off/companies"
                                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                    Управляющие организации Владивостока
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.vl.ru/off/interviews"
                                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                    Посты
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-3">Сайты Владивостока</h3>
                        <ul className="space-y-2">
                            <li>
                                <a
                                    href="https://www.drom.ru/"
                                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                    Авто
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://kino.vl.ru/"
                                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                    Кино
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.farpost.ru/realty/"
                                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                    Недвижимость
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://newsvl.ru/"
                                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                    Новости
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.farpost.ru/"
                                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                    Объявления
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.farpost.ru/job/"
                                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                    Работа
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.vl.ru/spravochnik"
                                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                    Справочник компаний
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Информация</h3>
                        <ul className="space-y-1 mb-4">
                            <li>
                                <a
                                    href="https://www.farpost.ru/job/vacancy/"
                                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                    Вакансии
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.vl.ru/contacts"
                                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                    Контакты
                                </a>
                            </li>
                        </ul>

                        <div className="text-xs text-gray-500 space-y-2">
                            <p>
                                По вопросам, предложениям или ошибкам пишите на почту:{' '}
                                <button
                                    
                                    className="text-gray-600 hover:text-gray-800 transition-colors underline text-xs"
                                >
                                    off@vl.ru
                                </button>
                            </p>
                            <p>
                                © ООО «Фарпост», 2003 — 2025<br />
                                При любом использовании материалов{' '}
                                <a
                                    href="https://www.vl.ru/"
                                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                    ссылка на VL.ru
                                </a>{' '}
                                обязательна.<br />
                                Цитирование в Интернете возможно только при наличии гиперссылки.<br />
                                Все права защищены.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;