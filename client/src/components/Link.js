// React Router links that stay in the active language
import React from 'react';
import { Link as RouterLink, NavLink as RouterNavLink } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { localize } from '../routes';

export const Link = ({ to, ...props }) => <RouterLink to={localize(to, useLanguage().language)} {...props} />;

export const NavLink = ({ to, ...props }) => <RouterNavLink to={localize(to, useLanguage().language)} {...props} />;
