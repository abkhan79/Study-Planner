import { describe, it, expect } from 'vitest';
import { AssignmentService } from '../src/assignmentService.js';

function createMockStorage(initial = []) {
    let data = [...initial];
    return {
        load: () => [...data],
        save: (items) => { data = [...items]; }
    };
}

describe('US-01 & US-02: AssignmentService - Creation, Validation & Sorting', () => {
    it('adds a valid assignment and defaults empty course names to N/A', () => {
        const service = new AssignmentService(createMockStorage());
        const item = service.addAssignment({
            title: '  Final Reflection  ',
            course: '',
            date: '2026-12-10'
        });

        expect(item.title).toBe('Final Reflection');
        expect(item.course).toBe('N/A');
        expect(item.completed).toBe(false);
    });

    it('throws an error when title or due date is missing', () => {
        const service = new AssignmentService(createMockStorage());
        expect(() => service.addAssignment({ title: '   ', course: 'CS 319', date: '2026-12-10' })).toThrow();
        expect(() => service.addAssignment({ title: 'Valid Title', course: 'CS 319', date: '' })).toThrow();
    });

    it('sorts assignments chronologically by earliest due date first', () => {
        const service = new AssignmentService(createMockStorage());
        service.addAssignment({ title: 'Later Task', course: 'CS 319', date: '2026-12-20' });
        service.addAssignment({ title: 'Earliest Task', course: 'CS 319', date: '2026-12-08' });
        service.addAssignment({ title: 'Middle Task', course: 'CS 319', date: '2026-12-14' });

        const sorted = service.getAllSorted();
        expect(sorted.map((a) => a.title)).toEqual(['Earliest Task', 'Middle Task', 'Later Task']);
    });
});

describe('US-03: AssignmentService - Mark Complete', () => {
    it('toggles an assignment from Pending (false) to Completed (true) and back', () => {
        const service = new AssignmentService(createMockStorage());
        const item = service.addAssignment({
            title: 'Sprint 2 Report',
            course: 'CS 319',
            date: '2026-12-01'
        });

        expect(item.completed).toBe(false);

        const completedItem = service.toggleComplete(item.id);
        expect(completedItem.completed).toBe(true);

        const revertedItem = service.toggleComplete(item.id);
        expect(revertedItem.completed).toBe(false);
    });

    it('safely returns null without crashing when toggling a non-existent ID', () => {
        const service = new AssignmentService(createMockStorage());
        const result = service.toggleComplete('non-existent-id');
        expect(result).toBeNull();
    });
});

describe('US-04: AssignmentService - Progress Bar Calculation', () => {
    it('returns 0% without NaN when the assignment list is empty', () => {
        const service = new AssignmentService(createMockStorage());
        expect(service.calculateProgress()).toEqual({
            completedCount: 0,
            totalCount: 0,
            percentage: 0
        });
    });

    it('calculates accurate completion counts and rounded percentages', () => {
        const service = new AssignmentService(createMockStorage());
        const a1 = service.addAssignment({ title: 'Task 1', course: 'CS 319', date: '2026-12-01' });
        const a2 = service.addAssignment({ title: 'Task 2', course: 'CS 319', date: '2026-12-02' });
        service.addAssignment({ title: 'Task 3', course: 'CS 319', date: '2026-12-03' });
        service.addAssignment({ title: 'Task 4', course: 'CS 319', date: '2026-12-04' });

        service.toggleComplete(a1.id);
        expect(service.calculateProgress()).toEqual({
            completedCount: 1,
            totalCount: 4,
            percentage: 25
        });

        service.toggleComplete(a2.id);
        expect(service.calculateProgress()).toEqual({
            completedCount: 2,
            totalCount: 4,
            percentage: 50
        });
    });
});

describe('US-05: AssignmentService - Delete Assignment & Storage Persistence', () => {
    it('deletes an existing assignment and persists the updated list to storage', () => {
        const mockStorage = createMockStorage();
        const service = new AssignmentService(mockStorage);
        const a1 = service.addAssignment({ title: 'HW 1', course: 'CS 319', date: '2026-12-01' });
        const a2 = service.addAssignment({ title: 'HW 2', course: 'CS 319', date: '2026-12-05' });

        const deleted = service.deleteAssignment(a1.id);
        expect(deleted).toBe(true);
        expect(service.getAllSorted()).toHaveLength(1);
        expect(service.getAllSorted()[0].id).toBe(a2.id);
        expect(mockStorage.load()).toHaveLength(1);
    });

    it('returns false and leaves list unchanged when deleting a non-existent ID', () => {
        const service = new AssignmentService(createMockStorage());
        service.addAssignment({ title: 'HW 1', course: 'CS 319', date: '2026-12-01' });

        const deleted = service.deleteAssignment('missing-id');
        expect(deleted).toBe(false);
        expect(service.getAllSorted()).toHaveLength(1);
    });
});
