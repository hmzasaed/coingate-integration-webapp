const AUTH_ERROR_MESSAGES = {
  'auth/invalid-credential': 'The email or password is incorrect. Please check your credentials and try again.',
  'auth/user-not-found': 'No account was found for that email address.',
  'auth/wrong-password': 'The password you entered is incorrect.',
  'auth/email-already-in-use': 'An account already exists with this email address.',
  'auth/weak-password': 'Choose a stronger password with at least 6 characters.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
  'auth/network-request-failed': 'Network error. Please check your connection and try again.',
  'auth/operation-not-allowed': 'Email/password sign-in is not enabled for this Firebase project. Enable it in the Firebase console.',
};

export function getAuthErrorMessage(error) {
  const code = error?.code;
  if (code && AUTH_ERROR_MESSAGES[code]) {
    return AUTH_ERROR_MESSAGES[code];
  }

  const message = error?.message || 'Something went wrong. Please try again.';
  return message.replace(/^Firebase:\s*/i, '');
}
