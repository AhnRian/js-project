import {StrictMode} from 'react'

import {createRoot} from 'react-dom/client'

import '../src/tokens/colors.css'
import '../src/tokens/typography.css'

import Text from './components/Text'

function App() {
    return (
        <div>
            <Text variant="caption">caption 텍스트</Text>
            <Text variant="body-sm">body-sm 텍스트</Text>
            <Text variant="body">body 텍스트</Text>
            <Text variant="heading-sm">heading-sm 텍스트</Text>
            <Text variant="heading">heading 텍스트</Text>
            <Text variant="heading-lg">heading-lg 텍스트</Text>
            <Text variant="body" color="secondary">
                secondary 색상 body
            </Text>
            <Text variant="body" color="brand">
                brand 색상 body
            </Text>
            <Text variant="body" color="success">
                success 색상 body
            </Text>
            <Text variant="body" color="error">
                error 색상 body
            </Text>
            <Text variant="body" color="warning">
                warning 색상 body
            </Text>
            <Text variant="body" weight="bold">
                굵게 override한 body
            </Text>
            <Text variant="heading" as="div">
                시각적으로만 heading, 실제 태그는 div
            </Text>
        </div>
    )
}

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App />
    </StrictMode>,
)
