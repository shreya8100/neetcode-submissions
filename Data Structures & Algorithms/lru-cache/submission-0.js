class Node{
    constructor(key, val){
        this.key = key
        this.val = val
        this.prev = null
        this.next = null
    }
}

class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity
        this.cache = new Map() //Map key to Node
        this.left = new Node(0, 0) // Left - LRU
        this.right = new Node(0, 0) // Right - Most Recent
        this.left.next = this.right
        this.right.prev = this.left
    }

    //Remove from the list
    remove(node){
        const previousNode = node.prev
        const nextNode = node.next

        previousNode.next = nextNode
        nextNode.prev = previousNode
    }

    //Insert at right
    insert(node){
        const previousNode = this.right.prev
        previousNode.next = node
        node.prev = previousNode
        node.next = this.right
        this.right.prev = node
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        let targetValue = -1
        if(this.cache.has(key)){
            const node = this.cache.get(key)
            this.remove(node)
            this.insert(node)
            targetValue = node.val
        }
        return targetValue
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        if(this.cache.has(key)){
            const node = this.cache.get(key)
            this.remove(node)
        }
        const newNode = new Node(key, value)
        this.cache.set(key, newNode)
        this.insert(newNode)

        if(this.cache.size > this.capacity){
            const lru = this.left.next
            this.remove(lru)
            this.cache.delete(lru.key)
        }
    }
}
