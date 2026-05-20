import React, { useState, useEffect } from 'react';
import { requestService } from '../../services/request.service';
import type { Request } from '../../types';
import './AdminPanel.css';

const AdminPanel: React.FC = () => {
    const [requests, setRequests] = useState<Request[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const requestsData = await requestService.getAllRequests();
            setRequests(requestsData);
        } catch (error) {
            console.error('Error loading data:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id: number, status: 'NEW' | 'STUDING' | 'DONE') => {
        try {
            await requestService.updateRequestStatus(id, status);
            loadData();
            alert('Статус заявки обновлен');
        } catch (error) {
            console.error('Error updating status:', error);
            alert('Ошибка обновления статуса');
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'NEW': return 'Новая';
            case 'STUDING': return 'Идет обучение';
            case 'DONE': return 'Завершена';
            default: return status;
        }
    };

    const getStatusClass = (status: string) => {
        switch (status) {
            case 'NEW': return 'status-new';
            case 'STUDING': return 'status-studing';
            case 'DONE': return 'status-done';
            default: return '';
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (loading) return <div className="loading">Загрузка...</div>;

    return (
        <div className="admin-container">
            <h1>Панель администратора</h1>

            <div className="requests-list">
                {requests.length === 0 ? (
                    <p className="no-data">Нет заявок</p>
                ) : (
                    requests.map(request => (
                        <div key={request.id} className="request-card admin-card">
                            <div className="request-header">
                                <div>
                                    <span className="request-code">Заявка №{request.code}</span>
                                    <span className="user-info">
                                        {request.userRel?.surname} {request.userRel?.name}
                                    </span>
                                </div>
                                <span className={`status ${getStatusClass(request.status)}`}>
                                    {getStatusText(request.status)}
                                </span>
                            </div>
                            <div className="request-body">
                                <p><strong>Курс:</strong> {request.courseRel?.title}</p>
                                <p><strong>Дата начала:</strong> {formatDate(request.startDate)}</p>
                                <p><strong>Дата подачи:</strong> {formatDate(request.requestDate)}</p>
                                <p><strong>Способ оплаты:</strong> {request.buingForm === 'CASH' ? 'Наличными' : 'Переводом'}</p>
                                <p><strong>Контакты:</strong> {request.userRel?.email}, {request.userRel?.phone}</p>
                            </div>
                            <div className="request-actions">
                                <select
                                    value={request.status}
                                    onChange={(e) => updateStatus(request.id, e.target.value as any)}
                                    className="status-select"
                                >
                                    <option value="NEW">Новая</option>
                                    <option value="STUDING">Идет обучение</option>
                                    <option value="DONE">Обучение завершено</option>
                                </select>
                                <button
                                    className="btn-details"
                                    onClick={() => setSelectedRequest(request)}
                                >
                                    Подробнее
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {selectedRequest && (
                <div className="modal-overlay" onClick={() => setSelectedRequest(null)}>
                    <div className="modal-content large" onClick={(e) => e.stopPropagation()}>
                        <h3>Детали заявки #{selectedRequest.code}</h3>
                        <div className="request-details">
                            <div className="detail-row">
                                <strong>Пользователь:</strong>
                                <span>{selectedRequest.userRel?.surname} {selectedRequest.userRel?.name}</span>
                            </div>
                            <div className="detail-row">
                                <strong>Email:</strong>
                                <span>{selectedRequest.userRel?.email}</span>
                            </div>
                            <div className="detail-row">
                                <strong>Телефон:</strong>
                                <span>{selectedRequest.userRel?.phone}</span>
                            </div>
                            <div className="detail-row">
                                <strong>Курс:</strong>
                                <span>{selectedRequest.courseRel?.title}</span>
                            </div>
                            <div className="detail-row">
                                <strong>Описание курса:</strong>
                                <span>{selectedRequest.courseRel?.description}</span>
                            </div>
                            <div className="detail-row">
                                <strong>Стоимость:</strong>
                                <span>{selectedRequest.courseRel?.price?.toLocaleString()} ₽</span>
                            </div>
                            <div className="detail-row">
                                <strong>Дата начала:</strong>
                                <span>{formatDate(selectedRequest.startDate)}</span>
                            </div>
                            <div className="detail-row">
                                <strong>Способ оплаты:</strong>
                                <span>{selectedRequest.buingForm === 'CASH' ? 'Наличными' : 'Переводом'}</span>
                            </div>
                            <div className="detail-row">
                                <strong>Статус:</strong>
                                <span className={`status ${getStatusClass(selectedRequest.status)}`}>
                                    {getStatusText(selectedRequest.status)}
                                </span>
                            </div>
                        </div>
                        <div className="modal-actions">
                            <button onClick={() => setSelectedRequest(null)} className="btn-secondary">
                                Закрыть
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminPanel;