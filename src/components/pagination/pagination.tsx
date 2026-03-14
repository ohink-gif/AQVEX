import React from 'react';
import { PaginationRoot, PageButton, Ellipsis, ArrowButton } from './styled';

import leftIcon from '../../assets/icons/left.svg';
import rightIcon from '../../assets/icons/right.svg';

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const getPageItems = (currentPage: number, totalPages: number) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: Array<number | '...'> = [1];
  const left = Math.max(2, currentPage - 1);
  const right = Math.min(totalPages - 1, currentPage + 1);

  if (left > 2) pages.push('...');

  for (let i = left; i <= right; i += 1) {
    pages.push(i);
  }

  if (right < totalPages - 1) pages.push('...');

  pages.push(totalPages);

  return pages;
};

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = getPageItems(currentPage, totalPages);

  return (
    <PaginationRoot>
      <ArrowButton onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
        <img src={leftIcon} alt="Previous" />
      </ArrowButton>

      {pages.map((page, index) =>
        page === '...' ? (
          <Ellipsis key={`ellipsis-${index}`}>…</Ellipsis>
        ) : (
          <PageButton
            key={`page-${page}`}
            active={page === currentPage}
            onClick={() => onPageChange(page)}
          >
            {page}
          </PageButton>
        )
      )}

      <ArrowButton onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>
        <img src={rightIcon} alt="Next" />
      </ArrowButton>
    </PaginationRoot>
  );
};

export default Pagination;
