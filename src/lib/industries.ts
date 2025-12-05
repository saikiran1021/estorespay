// This file mocks industry partner data.
import type { Industry } from './definitions';

let industries: Industry[] = [
    {
        id: '1',
        name: 'Tech Solutions Inc.',
        type: 'Software',
        studentCapacity: 30,
        availableDate: '2024-09-15',
        contactName: 'John Doe',
        contactEmail: 'john.doe@techsolutions.com',
        contactPhone: '111-222-3333',
    },
    {
        id: '2',
        name: 'Innovate Creations',
        type: 'Design & Engineering',
        studentCapacity: 20,
        availableDate: '2024-10-01',
        contactName: 'Jane Smith',
        contactEmail: 'jane.smith@innovate.com',
        contactPhone: '444-555-6666',
    },
     {
        id: '3',
        name: 'Quantum Analytics',
        type: 'Data Science',
        studentCapacity: 25,
        availableDate: '2024-09-20',
        contactName: 'Peter Jones',
        contactEmail: 'peter.j@quantum.com',
        contactPhone: '777-888-9999',
    },
];

export const getIndustries = (): Industry[] => {
    return industries;
};

export const addIndustry = (data: Omit<Industry, 'id'>): Industry => {
    const newIndustry: Industry = {
        id: String(industries.length + 1),
        ...data,
    };
    industries.push(newIndustry);
    return newIndustry;
};
