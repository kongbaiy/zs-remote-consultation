import { getAccessToken } from '@packages/utils'
import axios, { type AxiosProgressEvent } from 'axios'

export async function axiosDownload(url: string, fileName: string = '') {
    const authInfo = getAccessToken() || {}

    const response = await axios({
        url,
        method: 'GET',
        responseType: 'blob',
        headers: {
            authorization: authInfo.authorization,
            sessionId: authInfo.sessionId,
        },
        onDownloadProgress: (progressEvent: AxiosProgressEvent) => {
            const percentCompleted = progressEvent.total
                ? Math.round((progressEvent.loaded * 100) / progressEvent.total)
                : 0
            console.log(`Download progress: ${percentCompleted}%`)
        },
    })

    const urlObject = URL.createObjectURL(response.data)

    // 创建下载链接
    const a = document.createElement('a')
    a.href = urlObject
    a.download = fileName
    document.body.appendChild(a)
    a.click()

    // 清理对象 URL
    URL.revokeObjectURL(urlObject)
    document.body.removeChild(a)
}

export async function blobDownload(downloadUrl: string, downloadFileName: string) {
    const blob = await getBlob(downloadUrl)
    saveAs(blob, downloadFileName)
}

function getBlob(url: string) {
    return new Promise<Blob>((resolve, reject) => {
        const xhr = new XMLHttpRequest()

        xhr.open('GET', url, true)
        xhr.responseType = 'blob'
        xhr.onload = () => {
            if (xhr.status === 200) {
                resolve(xhr.response)
            } else {
                reject(new Error(`Request failed with status ${xhr.status}`))
            }
        }
        xhr.onerror = () => {
            reject(new Error('Request failed'))
        }

        xhr.send()
    })
}

function saveAs(blob: Blob, filename: string) {
    const link = document.createElement('a')
    const body = document.body

    link.href = window.URL.createObjectURL(blob)
    link.download = filename

    // hide the link
    link.style.display = 'none'
    body.appendChild(link)

    link.click()
    body.removeChild(link)

    window.URL.revokeObjectURL(link.href)
}
