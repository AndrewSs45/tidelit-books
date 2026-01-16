import React, { ReactNode } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
  errorInfo: string
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: '',
    }
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('🚨 Error caught by boundary:', error)
    console.error('Error info:', errorInfo)

    this.setState({
      error,
      errorInfo: errorInfo?.componentStack || '',
    })
  }

  resetError = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: '',
    })
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            <View style={styles.content}>
              <Text style={styles.title}>⚠️ Oops! Something went wrong</Text>

              <View style={styles.errorBox}>
                <Text style={styles.errorMessage}>
                  {this.state.error?.message || 'An unexpected error occurred'}
                </Text>

                {this.state.errorInfo && (
                  <View style={styles.stackTraceBox}>
                    <Text style={styles.stackTraceLabel}>Details:</Text>
                    <Text style={styles.stackTrace}>{this.state.errorInfo}</Text>
                  </View>
                )}
              </View>

              <View style={styles.helpText}>
                <Text style={styles.helpTitle}>What you can try:</Text>
                <Text style={styles.helpItem}>✓ Press the button below to try again</Text>
                <Text style={styles.helpItem}>✓ Close and restart the app</Text>
                <Text style={styles.helpItem}>✓ Check your internet connection</Text>
              </View>

              <TouchableOpacity style={styles.button} onPress={this.resetError}>
                <Text style={styles.buttonText}>🔄 Try Again</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      )
    }

    return this.props.children
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    justifyContent: 'center',
    minHeight: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#dc2626',
    marginBottom: 20,
    textAlign: 'center',
  },
  errorBox: {
    backgroundColor: '#fee2e2',
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#dc2626',
  },
  errorMessage: {
    fontSize: 14,
    color: '#991b1b',
    fontWeight: '500',
    marginBottom: 12,
  },
  stackTraceBox: {
    backgroundColor: '#fecaca',
    borderRadius: 4,
    padding: 12,
    marginTop: 12,
  },
  stackTraceLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7f1d1d',
    marginBottom: 8,
  },
  stackTrace: {
    fontSize: 11,
    color: '#7f1d1d',
    fontFamily: 'Courier New',
    lineHeight: 16,
  },
  helpText: {
    backgroundColor: '#dbeafe',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
    borderLeftWidth: 4,
    borderLeftColor: '#0066cc',
  },
  helpTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0c4a6e',
    marginBottom: 12,
  },
  helpItem: {
    fontSize: 13,
    color: '#0c4a6e',
    marginBottom: 8,
    lineHeight: 18,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    backgroundColor: '#0066cc',
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
})
