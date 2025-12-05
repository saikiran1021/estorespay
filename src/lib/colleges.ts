
// This file mocks college partner data.
import type { College } from './definitions';

let colleges: College[] = [
    {
        id: '1',
        name: 'State University',
        authorizedPerson: 'Dr. Eleanor Vance',
        email: 'evance@stateu.edu',
        phone: '123-456-7890',
    },
    {
        id: '2',
        name: 'City College of Technology',
        authorizedPerson: 'Prof. Ben Carter',
        email: 'bcarter@citytech.edu',
        phone: '098-765-4321',
    },
     {
        id: '3',
        name: 'Northwood Institute',
        authorizedPerson: 'Dean Miller',
        email: 'dean.miller@northwood.org',
        phone: '555-123-4567',
    },
];

export const getColleges = (): College[] => {
    return colleges;
};

export const addCollege = (data: Omit<College, 'id'>): College => {
    const newCollege: College = {
        id: String(colleges.length + 1),
        ...data,
    };
    colleges.push(newCollege);
    return newCollege;
};

export const removeCollege = (id: string): void => {
    colleges = colleges.filter(c => c.id !== id);
}
