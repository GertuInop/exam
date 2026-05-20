import React, { useState, useEffect } from 'react';
import { requestService } from '../../services/request.service';
import type { Request } from '../../types';
import './RequestList.css';

const RequestList: React.FC = () => {
    const [requests, setRequests] = useState<Request[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const requestsData = await requestService.getUserRequests();
            setRequests(requestsData);
        } catch (error) {
            console.error('Error loading data:', error);
        } finally {
            setLoading(false);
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

    if (loading) return <div className="loading">Загрузка...</div>;

    return (
        <div className="requests-container">
            <h1>Мои заявки</h1>

            <div className="requests-list">
                {requests.length === 0 ? (
                    <p className="no-data">У вас пока нет заявок</p>
                ) : (
                    requests.map(request => (
                        <div key={request.id} className="request-card">
                            <div className="request-header">
                                <span className="request-code">Заявка №{request.code}</span>
                                <span className={`status ${getStatusClass(request.status)}`}>
                                    {getStatusText(request.status)}
                                </span>
                            </div>
                            <div className="request-body">
                                <p><strong>Курс:</strong> {request.courseRel?.title}</p>
                                <p><strong>Дата начала:</strong> {new Date(request.startDate).toLocaleDateString()}</p>
                                <p><strong>Дата подачи:</strong> {new Date(request.requestDate).toLocaleDateString()}</p>
                                <p><strong>Способ оплаты:</strong> {request.buingForm === 'CASH' ? 'Наличными' : 'Переводом'}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default RequestList;