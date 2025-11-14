import React from 'react';
import { competitors } from '../data/mock';
import { Check, X } from 'lucide-react';

const Comparison = () => {
  const renderCell = (value) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check size={20} style={{ color: '#22c55e' }} />
      ) : (
        <X size={20} style={{ color: '#ef4444' }} />
      );
    }
    return value;
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <h2 className="heading-1">How We Compare</h2>
          <p className="body-medium" style={{ marginTop: '0.75rem', color: 'var(--text-secondary)' }}>
            See why leading content creators choose us over the competition
          </p>
        </div>
        
        <div className="comparison-table">
          <table>
            <thead>
              <tr>
                <th>Feature</th>
                <th style={{ background: 'var(--text-primary)' }}>AI Writer (Us)</th>
                <th>Jasper</th>
                <th>Copy.ai</th>
                <th>Writesonic</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((row, index) => (
                <tr key={index}>
                  <td className="body-small" style={{ fontWeight: 500 }}>{row.feature}</td>
                  <td className="body-small" style={{ fontWeight: 600, background: 'var(--accent-purple-200)' }}>
                    {renderCell(row.us)}
                  </td>
                  <td className="body-small">{renderCell(row.jasper)}</td>
                  <td className="body-small">{renderCell(row.copyai)}</td>
                  <td className="body-small">{renderCell(row.writesonic)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Comparison;