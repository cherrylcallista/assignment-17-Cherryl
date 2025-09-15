"use client"
import { Layout, Menu } from 'antd'

const { Header, Sider, Content, Footer } = Layout

function Index() {
    return (
        <Layout style={{ height: '100vh' }}>
            <Header style={{ color: 'white', fontSize: '1rem' }}>
                Header
            </Header>

            <Layout style={{ height: '100vh' }}>
                <Sider style={{ borderRight: 'solid 1px black' }}>
                    <Menu
                        theme='dark'
                        mode="inline"
                        defaultSelectedKeys={['1']}
                        items={[
                            {
                                key: '1',
                                label: 'Home',
                            },
                            {
                                key: '2',
                                label: 'About',
                            },
                            {
                                key: '3',
                                label: 'Contact',
                            },
                        ]}
                    />
                </Sider>
                <Content className="p-6 bg-gray-100">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h1 className="text-3xl font-bold mb-4 text-gray-800">Content</h1>

                        <p className="text-gray-600">
                            Besok 11 RPL Demo bareng kak Mala
                        </p>
                    </div>
                </Content>
            </Layout>

            <Footer className="text-center text-gray-400 py-4 shadow-2xl" style={{ backgroundColor: 'pink' }}>
                Footer
            </Footer>
        </Layout>
    )
}

export default Index