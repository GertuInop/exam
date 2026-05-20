import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { requestService } from '../../services/request.service';
import { courseService } from '../../services/course.service';
import './RequestForm.css';

const RequestForm: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        courseTitle: '',
        startDate: '',
        buingForm: 'CASH' as 'CASH' | 'TRANSFER'
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);
    const [courseFound, setCourseFound] = useState(false);
    const [coursePrice, setCoursePrice] = useState<number | null>(null);

    const handleCourseSearch = async () => {
        if (!formData.courseTitle.trim()) {
            setErrors({ courseTitle: 'Введите название курса' });
            return;
        }

        try {
            const course = await courseService.searchCourse(formData.courseTitle);
            if (course) {
                setCourseFound(true);
                setCoursePrice(course.price);
                setErrors({});
            } else {
                setCourseFound(false);
                setErrors({ courseTitle: 'Курс не найден' });
                setCoursePrice(null);
            }
        } catch (error) {
            setErrors({ courseTitle: 'Ошибка поиска курса' });
            setCourseFound(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!courseFound) {
            setErrors({ courseTitle: 'Сначала найдите курс' });
            return;
        }

        if (!formData.startDate) {
            setErrors({ startDate: 'Выберите дату начала обучения' });
            return;
        }

        setLoading(true);
        try {
            await requestService.createRequest(formData);
            alert('Заявка успешно отправлена на рассмотрение!');
            navigate('/requests');
        } catch (error: any) {
            setErrors({ submit: error.response?.data?.error || 'Ошибка отправки заявки' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="request-form-container">
            <div className="request-form-card">
                <h2>Формирование заявки на обучение</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Название курса *</label>
                        <div className="search-group">
                            <input
                                type="text"
                                value={formData.courseTitle}
                                onChange={(e) => {
                                    setFormData({ ...formData, courseTitle: e.target.value });
                                    setCourseFound(false);
                                    setCoursePrice(null);
                                }}
                                placeholder="Введите название курса"
                            />
                            <button
                                type="button"
                                onClick={handleCourseSearch}
                                className="btn-secondary"
                            >
                                Найти
                            </button>
                        </div>
                        {errors.courseTitle && <span className="error">{errors.courseTitle}</span>}
                        {courseFound && coursePrice && (
                            <div className="course-info">
                                Курс найден! Стоимость: {coursePrice} ₽
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <label>Желаемая дата начала обучения *</label>
                        <input
                            type="date"
                            value={formData.startDate}
                            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                            min={new Date().toISOString().split('T')[0]}
                        />
                        {errors.startDate && <span className="error">{errors.startDate}</span>}
                    </div>

                    <div className="form-group">
                        <label>Способ оплаты *</label>
                        <div className="radio-group">
                            <label>
                                <input
                                    type="radio"
                                    value="CASH"
                                    checked={formData.buingForm === 'CASH'}
                                    onChange={(e) => setFormData({ ...formData, buingForm: e.target.value as 'CASH' })}
                                />
                                Наличными
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    value="TRANSFER"
                                    checked={formData.buingForm === 'TRANSFER'}
                                    onChange={(e) => setFormData({ ...formData, buingForm: e.target.value as 'TRANSFER' })}
                                />
                                Перевод по номеру телефона
                            </label>
                        </div>
                    </div>

                    {errors.submit && <div className="error-message">{errors.submit}</div>}

                    <button
                        type="submit"
                        disabled={loading || !courseFound}
                        className="btn-primary"
                    >
                        {loading ? 'Отправка...' : 'Отправить заявку'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RequestForm;