import { crudAssignment } from './crud.js';
import { todoAssignment } from './todo.js';
import { authAssignment } from './auth.js';
import { searchableListAssignment } from './searchable-list.js';
import { paginationAssignment } from './pagination.js';
import { infiniteScrollAssignment } from './infinite-scroll.js';
import { productListingAssignment } from './product-listing.js';
import { weatherAssignment } from './weather.js';
import { imagePickerAssignment } from './image-picker.js';
import { modalAssignment } from './modal.js';
import { formValidationAssignment } from './form-validation.js';
import { asyncStorageCrudAssignment } from './asyncstorage-crud.js';

export const assignments = [
  crudAssignment,
  todoAssignment,
  authAssignment,
  searchableListAssignment,
  paginationAssignment,
  infiniteScrollAssignment,
  productListingAssignment,
  weatherAssignment,
  imagePickerAssignment,
  modalAssignment,
  formValidationAssignment,
  asyncStorageCrudAssignment,
];

export function getAssignmentBySlug(slug) {
  return assignments.find((assignment) => assignment.slug === slug);
}

export function getAssignmentFilesBundle(assignment) {
  if (!assignment || !Array.isArray(assignment.files)) {
    return '';
  }
  return assignment.files
    .map((file) => {
      const header = `// ===== ${file.path} =====`;
      return `${header}\n${file.code}`;
    })
    .join('\n\n');
}